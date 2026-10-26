import { withTransaction } from '../config/database.js';
import { expenseRepository } from '../repositories/expenseRepository.js';
import { activityRepository } from '../repositories/activityRepository.js';
import { balanceRepository } from '../repositories/balanceRepository.js';

export const expenseService = {
  /**
   * Atomically creates an expense, its participants, individual shares,
   * optional receipt items and item assignments within a single ACID transaction.
   */
  async createExpenseWithSplits({
    groupId, createdBy, paidBy, title, description, totalAmount, currency = 'LKR',
    expenseDate, categoryId, receiptId, splitMethod = 'EQUAL', paymentMethod = 'Cash',
    notes, participants = [], shares = [], items = [], itemAssignments = []
  }) {
    // 1. Monetary validation: totalAmount must be strictly positive
    const parsedTotal = parseFloat(totalAmount);
    if (isNaN(parsedTotal) || parsedTotal <= 0) {
      throw new Error('Expense total amount must be a positive number.');
    }

    // 2. Validate shares sum matches totalAmount
    if (shares.length > 0) {
      const sharesSum = shares.reduce((acc, s) => acc + parseFloat(s.amountOwed || 0), 0);
      const difference = Math.abs(sharesSum - parsedTotal);
      if (difference > 0.05) {
        throw new Error(`The sum of member shares (LKR ${sharesSum.toFixed(2)}) does not match the expense total (LKR ${parsedTotal.toFixed(2)}).`);
      }
    }

    return await withTransaction(async (client) => {
      // Step A: Create expense header
      const expense = await expenseRepository.createExpense({
        groupId, createdBy, paidBy, title, description, totalAmount: parsedTotal,
        currency, expenseDate, categoryId, receiptId, splitMethod, paymentMethod, notes
      }, client);

      // Step B: Record participants
      const participantUserIds = participants.length > 0 
        ? participants 
        : shares.map(s => s.userId);
      
      if (participantUserIds.length > 0) {
        await expenseRepository.addParticipants(expense.id, participantUserIds, client);
      }

      // Step C: Record expense shares
      let createdShares = [];
      if (shares.length > 0) {
        createdShares = await expenseRepository.addShares(expense.id, shares, client);
      }

      // Step D: Record itemized lines if available (Receipt OCR flow)
      let createdItems = [];
      if (items.length > 0) {
        createdItems = await expenseRepository.addItems(expense.id, items, client);

        // If item assignments map to item indices/IDs
        if (itemAssignments.length > 0) {
          const mappedAssignments = itemAssignments.map(ia => {
            const matchedItem = typeof ia.itemIndex === 'number' ? createdItems[ia.itemIndex] : null;
            return {
              expenseItemId: matchedItem ? matchedItem.id : ia.expenseItemId,
              userId: ia.userId,
              quantity: ia.quantity,
              assignedAmount: ia.assignedAmount
            };
          }).filter(a => !!a.expenseItemId);

          if (mappedAssignments.length > 0) {
            await expenseRepository.addItemAssignments(mappedAssignments, client);
          }
        }
      }

      // Step E: Log activity history
      await activityRepository.log({
        groupId,
        userId: createdBy,
        actionType: 'expense_added',
        entityType: 'expense',
        entityId: expense.id,
        description: `Added expense "${title}" for LKR ${parsedTotal.toLocaleString()}`,
        reference: `EXP-${Date.now().toString().slice(-4)}`,
        badgeType: 'amber'
      }, client);

      // Step F: Refresh balance cache
      await balanceRepository.syncMemberBalanceCache(groupId, client);

      return {
        expense,
        shares: createdShares,
        items: createdItems
      };
    });
  }
};
