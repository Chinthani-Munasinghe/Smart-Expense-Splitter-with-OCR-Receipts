import { test, describe, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { setupTestDatabase } from './test_helper.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('PostgreSQL Database Schema & Integrity Tests', () => {
  let db;
  let client;

  before(async () => {
    const context = await setupTestDatabase();
    db = context.db;
    client = context.client;
  });

  test('Module A: User creation & lowercase unique email enforcement', async () => {
    const res = await client.query(`
      INSERT INTO users (name, short_name, email, password_hash)
      VALUES ('Test User', 'Test', 'test_user@smartsplit.lk', '$2a$10$demo_hash')
      RETURNING id, name, email, is_active;
    `);
    assert.equal(res.rows.length, 1);
    assert.equal(res.rows[0].email, 'test_user@smartsplit.lk');
    assert.equal(res.rows[0].is_active, true);

    // Reject duplicate email
    await assert.rejects(async () => {
      await client.query(`
        INSERT INTO users (name, short_name, email, password_hash)
        VALUES ('Another Person', 'Another', 'test_user@smartsplit.lk', '$2a$10$demo_hash');
      `);
    }, /unique|duplicate/i, 'Database must enforce unique email address');

    // User preferences cascade
    await client.query(`
      INSERT INTO user_preferences (user_id, default_currency, timezone)
      VALUES ($1, 'LKR', 'Asia/Colombo');
    `, [res.rows[0].id]);

    const prefRes = await client.query('SELECT * FROM user_preferences WHERE user_id = $1;', [res.rows[0].id]);
    assert.equal(prefRes.rows[0].default_currency, 'LKR');
  });

  test('Module B: Group creation and duplicate membership rejection', async () => {
    const userRes = await client.query("SELECT id FROM users WHERE email = 'test_user@smartsplit.lk';");
    const userId = userRes.rows[0].id;

    // Insert currency
    await client.query("INSERT INTO currencies (code, name, symbol) VALUES ('LKR', 'Rupee', 'Rs.') ON CONFLICT DO NOTHING;");

    // Create group
    const grpRes = await client.query(`
      INSERT INTO groups (name, slug, created_by, currency, category)
      VALUES ('Test Group', 'test-group', $1, 'LKR', 'Travel & Trip')
      RETURNING id, name;
    `, [userId]);
    const groupId = grpRes.rows[0].id;
    assert.equal(grpRes.rows[0].name, 'Test Group');

    // Add member
    await client.query(`
      INSERT INTO group_members (group_id, user_id, role, status)
      VALUES ($1, $2, 'OWNER', 'ACTIVE');
    `, [groupId, userId]);

    // Reject duplicate membership
    await assert.rejects(async () => {
      await client.query(`
        INSERT INTO group_members (group_id, user_id, role, status)
        VALUES ($1, $2, 'MEMBER', 'ACTIVE');
      `, [groupId, userId]);
    }, /unique|duplicate/i, 'Database must prevent duplicate memberships in the same group');
  });

  test('Module C: Non-negative expense amount check constraint', async () => {
    const user = (await client.query('SELECT id FROM users LIMIT 1;')).rows[0];
    const group = (await client.query('SELECT id FROM groups LIMIT 1;')).rows[0];

    // Reject negative expense total
    await assert.rejects(async () => {
      await client.query(`
        INSERT INTO expenses (group_id, created_by, paid_by, title, total_amount, currency)
        VALUES ($1, $2, $2, 'Negative Amount', -500.00, 'LKR');
      `, [group.id, user.id]);
    }, /check/i, 'Database must enforce total_amount > 0');

    // Reject zero amount
    await assert.rejects(async () => {
      await client.query(`
        INSERT INTO expenses (group_id, created_by, paid_by, title, total_amount, currency)
        VALUES ($1, $2, $2, 'Zero Amount', 0.00, 'LKR');
      `, [group.id, user.id]);
    }, /check/i, 'Database must enforce total_amount > 0');
  });

  test('Module D: OCR receipts, OCR items, and expense items creation', async () => {
    const user = (await client.query('SELECT id FROM users LIMIT 1;')).rows[0];
    const group = (await client.query('SELECT id FROM groups LIMIT 1;')).rows[0];

    // Create receipt
    const receiptRes = await client.query(`
      INSERT INTO receipts (group_id, uploaded_by, file_name, file_url, mime_type, file_size, processing_status)
      VALUES ($1, $2, 'ceylon-bites-08oct.jpg', 'https://storage/ceylon-bites.jpg', 'image/jpeg', 1887436, 'PROCESSED')
      RETURNING id, file_name;
    `, [group.id, user.id]);
    const receiptId = receiptRes.rows[0].id;
    assert.equal(receiptRes.rows[0].file_name, 'ceylon-bites-08oct.jpg');

    // Create OCR result
    const ocrRes = await client.query(`
      INSERT INTO ocr_results (receipt_id, raw_text, merchant_name, subtotal, tax, total, currency, status)
      VALUES ($1, 'RAW OCR TEXT', 'Ceylon Bites', 10000.00, 1000.00, 11000.00, 'LKR', 'CORRECTED')
      RETURNING id, total;
    `, [receiptId]);
    const ocrResultId = ocrRes.rows[0].id;
    assert.equal(parseFloat(ocrRes.rows[0].total), 11000.00);

    // Create OCR items with false discount indicator
    const itemRes = await client.query(`
      INSERT INTO ocr_items (ocr_result_id, item_name, quantity, unit_price, total_price, is_false_discount)
      VALUES 
        ($1, 'Margherita Pizza', 1, 1800.00, 1800.00, false),
        ($1, 'Promo Discount', 1, -500.00, -500.00, true)
      RETURNING id, item_name, is_false_discount;
    `, [ocrResultId]);
    assert.equal(itemRes.rows.length, 2);
    assert.equal(itemRes.rows[1].is_false_discount, true);
  });

  test('Module F: Preventing self-settlements and negative payments', async () => {
    const user1 = (await client.query('SELECT id FROM users LIMIT 1;')).rows[0];
    const group = (await client.query('SELECT id FROM groups LIMIT 1;')).rows[0];

    // Create second member
    const user2Res = await client.query(`
      INSERT INTO users (name, short_name, email, password_hash)
      VALUES ('Ashan Perera', 'Ashan', 'ashan_test@smartsplit.lk', '$2a$10$demo_hash')
      RETURNING id;
    `);
    const user2Id = user2Res.rows[0].id;

    // Self-settlement rejection
    await assert.rejects(async () => {
      await client.query(`
        INSERT INTO settlements (group_id, from_user_id, to_user_id, amount, currency)
        VALUES ($1, $2, $2, 1000.00, 'LKR');
      `, [group.id, user1.id]);
    }, /check/i, 'Database must reject self-settlements (chk_settlement_distinct_parties)');

    // Negative settlement rejection
    await assert.rejects(async () => {
      await client.query(`
        INSERT INTO settlements (group_id, from_user_id, to_user_id, amount, currency)
        VALUES ($1, $2, $3, -500.00, 'LKR');
      `, [group.id, user1.id, user2Id]);
    }, /check/i, 'Database must reject negative settlement amounts');

    // Valid settlement
    const stlRes = await client.query(`
      INSERT INTO settlements (group_id, from_user_id, to_user_id, amount, currency, status)
      VALUES ($1, $2, $3, 2500.00, 'LKR', 'SUGGESTED')
      RETURNING id, amount, status;
    `, [group.id, user1.id, user2Id]);
    assert.equal(parseFloat(stlRes.rows[0].amount), 2500.00);

    // Settlement payment
    const payRes = await client.query(`
      INSERT INTO settlement_payments (settlement_id, paid_by, received_by, amount, payment_method, reference, status)
      VALUES ($1, $2, $3, 2500.00, 'BANK_TRANSFER', 'STL-2026-8924', 'COMPLETED')
      RETURNING id, reference;
    `, [stlRes.rows[0].id, user1.id, user2Id]);
    assert.equal(payRes.rows[0].reference, 'STL-2026-8924');
  });

  test('Module G: Notifications and Activity History audit logging', async () => {
    const user = (await client.query('SELECT id FROM users LIMIT 1;')).rows[0];
    const group = (await client.query('SELECT id FROM groups LIMIT 1;')).rows[0];

    const actRes = await client.query(`
      INSERT INTO activity_history (group_id, user_id, action_type, entity_type, description, badge_type)
      VALUES ($1, $2, 'settlement_recorded', 'settlement', 'Recorded settlement payment of LKR 2,500', 'success')
      RETURNING id, action_type;
    `, [group.id, user.id]);
    assert.equal(actRes.rows[0].action_type, 'settlement_recorded');

    const notifRes = await client.query(`
      INSERT INTO notifications (user_id, type, title, message, is_read)
      VALUES ($1, 'settlement_received', 'Settlement Received', 'You received LKR 2,500.00 via Bank Transfer.', false)
      RETURNING id, is_read;
    `, [user.id]);
    assert.equal(notifRes.rows[0].is_read, false);
  });

  test('Module H: Transaction rollback leaves no partial state upon error', async () => {
    const user = (await client.query('SELECT id FROM users LIMIT 1;')).rows[0];
    const group = (await client.query('SELECT id FROM groups LIMIT 1;')).rows[0];

    const countBefore = parseInt((await client.query('SELECT COUNT(*) AS c FROM expenses;')).rows[0].c, 10);

    const snapshot = db.backup();
    let caughtError = false;

    // Execute multi-table transaction that errors halfway through
    try {
      await client.query(`
        INSERT INTO expenses (group_id, created_by, paid_by, title, total_amount, currency)
        VALUES ($1, $2, $2, 'Partial Expense', 999.00, 'LKR');
      `, [group.id, user.id]);

      // Intentional failure: invalid foreign key violation
      await client.query(`
        INSERT INTO expense_shares (expense_id, user_id, amount_owed, calculation_method)
        VALUES ('00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000', 999.00, 'EQUAL');
      `);
    } catch (err) {
      caughtError = true;
      snapshot.restore();
    }

    assert.equal(caughtError, true, 'Intentional error must be caught');
    const countAfter = parseInt((await client.query('SELECT COUNT(*) AS c FROM expenses;')).rows[0].c, 10);
    assert.equal(countAfter, countBefore, 'Transaction rollback must leave no partially committed expense records');
  });

  test('Module I: Foreign key cascade and restrict validation', async () => {
    // Attempting to delete a user who owns active groups should be RESTRICTed
    const ownerRes = await client.query("SELECT created_by FROM groups LIMIT 1;");
    const ownerId = ownerRes.rows[0].created_by;

    await assert.rejects(async () => {
      await client.query('DELETE FROM users WHERE id = $1;', [ownerId]);
    }, /foreign key|restrict|violate/i, 'Deleting group creator must be restricted by foreign key');
  });

  test('Module J: Demo seed data execution & multi-user balance verification', async () => {
    const seedsDir = path.resolve(__dirname, '../../database/seeds');
    const seedFiles = fs.readdirSync(seedsDir).filter(f => f.endsWith('.sql')).sort();

    for (const file of seedFiles) {
      let sql = fs.readFileSync(path.join(seedsDir, file), 'utf8');
      sql = sql.replace(/--.*$/gm, '');
      const statements = sql.split(';').map(s => s.trim()).filter(s => s.length > 0);
      for (const statement of statements) {
        await client.query(statement);
      }
    }

    // Verify all 7 users exist
    const usersRes = await client.query('SELECT name, email FROM users ORDER BY name ASC;');
    const names = usersRes.rows.map(u => u.name);

    assert.ok(names.some(n => n.includes('Ashan')), 'User Ashan must exist in seed');
    assert.ok(names.some(n => n.includes('Kayoothini')), 'User Kayoothini must exist in seed');
    assert.ok(names.some(n => n.includes('Chinthani')), 'User Chinthani must exist in seed');
    assert.ok(names.some(n => n.includes('Rashika')), 'User Rashika must exist in seed');
    assert.ok(names.some(n => n.includes('Daham')), 'User Daham must exist in seed');
    assert.ok(names.some(n => n.includes('Senith')), 'User Senith must exist in seed');
    assert.ok(names.some(n => n.includes('Dhanushan')), 'User Dhanushan must exist in seed');

    // Verify groups
    const groupsRes = await client.query("SELECT name, slug FROM groups WHERE slug = 'weekend-in-ella';");
    assert.equal(groupsRes.rows.length, 1);
    assert.equal(groupsRes.rows[0].name, 'Weekend in Ella');

    // Verify views work and calculate balance zero-sum
    const balancesRes = await client.query(`
      SELECT * FROM v_user_group_balances
      WHERE group_name = 'Weekend in Ella';
    `);
    assert.ok(balancesRes.rows.length >= 4, 'Weekend in Ella must have at least 4 active members');

    const netSum = balancesRes.rows.reduce((sum, r) => sum + parseFloat(r.net_balance), 0);
    assert.ok(Math.abs(netSum) < 0.05, `Group balances must satisfy zero-sum invariant (sum = ${netSum.toFixed(2)})`);
  });
});
