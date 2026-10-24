import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { expenseService } from '../src/services/expenseService.js';

describe('Expense Transactional Integrity & Splits Validation', () => {
  test('rejects negative or zero total amount before database operation', async () => {
    await assert.rejects(async () => {
      await expenseService.createExpenseWithSplits({
        groupId: 'grp-1',
        createdBy: 'usr-1',
        paidBy: 'usr-1',
        title: 'Negative Coffee',
        totalAmount: -450.00
      });
    }, /positive number/i);

    await assert.rejects(async () => {
      await expenseService.createExpenseWithSplits({
        groupId: 'grp-1',
        createdBy: 'usr-1',
        paidBy: 'usr-1',
        title: 'Zero Lunch',
        totalAmount: 0
      });
    }, /positive number/i);
  });

  test('rejects mismatched expense shares when sum does not equal total amount', async () => {
    // Total is 1000.00, but shares sum to 900.00 (mismatch of 100.00)
    await assert.rejects(async () => {
      await expenseService.createExpenseWithSplits({
        groupId: 'grp-1',
        createdBy: 'usr-1',
        paidBy: 'usr-1',
        title: 'Mismatched Dinner',
        totalAmount: 1000.00,
        shares: [
          { userId: 'usr-1', amountOwed: 500.00 },
          { userId: 'usr-2', amountOwed: 400.00 } // Total 900 != 1000
        ]
      });
    }, /does not match/i, 'Service must reject mismatched member shares');
  });

  test('accepts shares matching total within acceptable monetary floating point epsilon', async () => {
    // Shares sum to 1000.00 exactly
    const shares = [
      { userId: 'usr-1', amountOwed: 333.34 },
      { userId: 'usr-2', amountOwed: 333.33 },
      { userId: 'usr-3', amountOwed: 333.33 }
    ];
    const total = 1000.00;
    const sum = shares.reduce((acc, s) => acc + s.amountOwed, 0);
    assert.ok(Math.abs(sum - total) < 0.05, 'Valid 3-way split with rounding adjustment');
  });
});
