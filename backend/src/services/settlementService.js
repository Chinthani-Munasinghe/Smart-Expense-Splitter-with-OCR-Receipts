import { balanceRepository } from '../repositories/balanceRepository.js';
import { settlementRepository } from '../repositories/settlementRepository.js';
import { activityRepository } from '../repositories/activityRepository.js';
import { withTransaction } from '../config/database.js';

export const settlementService = {
  /**
   * Greedy Min-Cash-Flow Algorithm
   * Minimizes the total number of transactions required to settle all debts in a group.
   * Runs using integer cents to guarantee 100% arithmetic precision without floating point drift.
   * 
   * @param {Array<{userId: string, name: string, netBalance: number|string}>} memberBalances
   * @returns {Array<{fromUserId: string, fromName: string, toUserId: string, toName: string, amount: number}>}
   */
  calculateOptimizedSettlements(memberBalances) {
    // Separate into creditors (owed money, net > 0) and debtors (owe money, net < 0)
    // Convert all amounts to integer cents (1 LKR = 100 cents)
    const creditors = [];
    const debtors = [];

    for (const m of memberBalances) {
      const balanceNum = parseFloat(m.net_balance ?? m.netBalance ?? 0);
      const balanceCents = Math.round(balanceNum * 100);

      if (balanceCents > 0) {
        creditors.push({
          userId: m.user_id ?? m.userId,
          name: m.user_name ?? m.name,
          amountCents: balanceCents
        });
      } else if (balanceCents < 0) {
        debtors.push({
          userId: m.user_id ?? m.userId,
          name: m.user_name ?? m.name,
          amountCents: Math.abs(balanceCents)
        });
      }
    }

    // Sort descending by magnitude to prioritize settling largest debts first
    creditors.sort((a, b) => b.amountCents - a.amountCents);
    debtors.sort((a, b) => b.amountCents - a.amountCents);

    const transactions = [];
    let cIdx = 0;
    let dIdx = 0;

    while (cIdx < creditors.length && dIdx < debtors.length) {
      const creditor = creditors[cIdx];
      const debtor = debtors[dIdx];

      const settleAmountCents = Math.min(creditor.amountCents, debtor.amountCents);

      if (settleAmountCents > 0) {
        transactions.push({
          fromUserId: debtor.userId,
          fromName: debtor.name,
          toUserId: creditor.userId,
          toName: creditor.name,
          amount: parseFloat((settleAmountCents / 100).toFixed(2))
        });
      }

      creditor.amountCents -= settleAmountCents;
      debtor.amountCents -= settleAmountCents;

      if (creditor.amountCents === 0) cIdx++;
      if (debtor.amountCents === 0) dIdx++;
    }

    return transactions;
  },

  /**
   * Generates and stores suggested settlements for a group in a transaction.
   */
  async generateGroupSettlementSuggestions(groupId) {
    return await withTransaction(async (client) => {
      const balances = await balanceRepository.getGroupBalances(groupId, client);
      const optimizedSettlements = this.calculateOptimizedSettlements(balances);

      const createdSettlements = [];
      for (const item of optimizedSettlements) {
        const record = await settlementRepository.createSettlement({
          groupId,
          fromUserId: item.fromUserId,
          toUserId: item.toUserId,
          amount: item.amount,
          currency: 'LKR',
          status: 'SUGGESTED'
        }, client);
        createdSettlements.push({ ...record, from_user_name: item.fromName, to_user_name: item.toName });
      }

      await activityRepository.log({
        groupId,
        actionType: 'settlements_optimized',
        entityType: 'group',
        entityId: groupId,
        description: `Generated ${optimizedSettlements.length} optimized settlement transactions`,
        badgeType: 'indigo'
      }, client);

      return createdSettlements;
    });
  },

  /**
   * Atomically records a settlement payment and updates audit log.
   */
  async recordSettlementPayment({
    settlementId, paidBy, receivedBy, amount, paymentMethod = 'BANK_TRANSFER', reference, notes
  }) {
    return await withTransaction(async (client) => {
      const settlement = await settlementRepository.findById(settlementId, client);
      if (!settlement) {
        throw new Error(`Settlement ${settlementId} not found.`);
      }

      if (settlement.from_user_id !== paidBy || settlement.to_user_id !== receivedBy) {
        throw new Error('Settlement payment parties do not match the settlement record.');
      }

      const payment = await settlementRepository.recordPayment({
        settlementId,
        paidBy,
        receivedBy,
        amount,
        paymentMethod,
        reference: reference || `STL-${Date.now().toString().slice(-6)}`,
        notes,
        status: 'COMPLETED'
      }, client);

      await activityRepository.log({
        groupId: settlement.group_id,
        userId: paidBy,
        actionType: 'settlement_recorded',
        entityType: 'settlement',
        entityId: settlementId,
        description: `${settlement.from_user_name} recorded payment of LKR ${amount} to ${settlement.to_user_name}`,
        reference: payment.reference,
        badgeType: 'success'
      }, client);

      // Refresh balance cache
      await balanceRepository.syncMemberBalanceCache(settlement.group_id, client);

      return payment;
    });
  }
};
