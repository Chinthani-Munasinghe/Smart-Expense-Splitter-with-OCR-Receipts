import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { settlementService } from '../src/services/settlementService.js';

describe('Smart Settlement Optimization Algorithm', () => {
  test('optimizes 4-person debt network from multiple debts into minimum transactions', () => {
    // Balances matching mockData:
    // Ashan: +5000 (creditor)
    // Chinthani: -2000 (debtor)
    // Daham: -1500 (debtor)
    // Kayoothini: -1500 (debtor)
    const balances = [
      { userId: 'usr_ashan', name: 'Ashan', net_balance: 5000.00 },
      { userId: 'usr_chinthani', name: 'Chinthani', net_balance: -2000.00 },
      { userId: 'usr_daham', name: 'Daham', net_balance: -1500.00 },
      { userId: 'usr_kayoothini', name: 'Kayoothini', net_balance: -1500.00 },
    ];

    const result = settlementService.calculateOptimizedSettlements(balances);

    // Expected 3 payments direct to Ashan
    assert.equal(result.length, 3, 'Should reduce payments to exactly 3 direct transfers');

    const totalVolume = result.reduce((sum, t) => sum + t.amount, 0);
    assert.equal(totalVolume, 5000.00, 'Total transferred must exactly equal the net credit of 5000.00');

    // All recipients should be Ashan
    assert.ok(result.every(t => t.toUserId === 'usr_ashan'), 'All payments should be directed to Ashan');

    const chinthaniTx = result.find(t => t.fromUserId === 'usr_chinthani');
    assert.equal(chinthaniTx.amount, 2000.00);

    const dahamTx = result.find(t => t.fromUserId === 'usr_daham');
    assert.equal(dahamTx.amount, 1500.00);

    const kayoothiniTx = result.find(t => t.fromUserId === 'usr_kayoothini');
    assert.equal(kayoothiniTx.amount, 1500.00);
  });

  test('handles zero-balance members without generating transactions', () => {
    const balances = [
      { userId: 'usr_1', name: 'User 1', net_balance: 1000.00 },
      { userId: 'usr_2', name: 'User 2', net_balance: 0.00 },
      { userId: 'usr_3', name: 'User 3', net_balance: -1000.00 },
    ];

    const result = settlementService.calculateOptimizedSettlements(balances);
    assert.equal(result.length, 1);
    assert.equal(result[0].fromUserId, 'usr_3');
    assert.equal(result[0].toUserId, 'usr_1');
    assert.equal(result[0].amount, 1000.00);
  });

  test('preserves exact fractional cents arithmetic without float rounding drift', () => {
    const balances = [
      { userId: 'usr_1', name: 'User 1', net_balance: 33.33 },
      { userId: 'usr_2', name: 'User 2', net_balance: 66.67 },
      { userId: 'usr_3', name: 'User 3', net_balance: -100.00 },
    ];

    const result = settlementService.calculateOptimizedSettlements(balances);
    assert.equal(result.length, 2);
    const sum = result.reduce((acc, t) => acc + t.amount, 0);
    assert.equal(Math.round(sum * 100) / 100, 100.00);
  });
});
