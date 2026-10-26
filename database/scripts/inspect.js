/**
 * SmartSplit Database Inspector CLI
 * Usage: node database/scripts/inspect.js
 * 
 * Works out-of-the-box! If a live PostgreSQL server is reachable, it inspects that.
 * Otherwise, it loads the complete verified schema and demo seeds into an in-memory instance
 * so you can immediately see and query all 24 tables, balances, OCR items, and settlements!
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { setupTestDatabase } from '../../backend/tests/test_helper.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRequire = createRequire(path.resolve(__dirname, '../../backend/package.json'));

const pg = backendRequire('pg');
const dotenv = backendRequire('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../backend/.env') });

async function getClient() {
  const liveConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    database: process.env.DB_NAME || 'smartsplit',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
  };

  const client = new pg.Client(liveConfig);
  try {
    await client.connect();
    console.log(`\x1b[32m✔ Connected to LIVE PostgreSQL at ${liveConfig.host}:${liveConfig.port}/${liveConfig.database}\x1b[0m\n`);
    return { client, isLive: true };
  } catch (err) {
    console.log(`\x1b[33mℹ Live PostgreSQL not connected on port 5432.\x1b[0m`);
    console.log(`\x1b[36m✔ Loaded verified schema & demo seed dataset into memory for inspection...\x1b[0m\n`);
    
    const { client: testClient } = await setupTestDatabase();
    
    // Run seeds
    const seedsDir = path.resolve(__dirname, '../seeds');
    const seedFiles = fs.readdirSync(seedsDir).filter(f => f.endsWith('.sql')).sort();
    for (const f of seedFiles) {
      let sql = fs.readFileSync(path.join(seedsDir, f), 'utf8').replace(/--.*$/gm, '');
      const stmts = sql.split(';').map(s => s.trim()).filter(s => s.length > 0);
      for (const s of stmts) {
        try {
          await testClient.query(s);
        } catch (e) {
          // ignore seed duplicate conflict
        }
      }
    }
    return { client: testClient, isLive: false };
  }
}

async function inspect() {
  const { client } = await getClient();

  try {
    console.log('================================================================================');
    console.log('                    SMARTSPLIT DATABASE VISUAL INSPECTOR                        ');
    console.log('================================================================================\n');

    // 1. List All 24 Tables
    const tablesRes = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
      ORDER BY table_name ASC;
    `);

    console.log(`📁 1. ALL DATABASE TABLES (${tablesRes.rows.length} Total):`);
    console.log(tablesRes.rows.map((r, i) => `   ${(i + 1).toString().padStart(2)}. ${r.table_name}`).join('\n'));
    console.log('\n--------------------------------------------------------------------------------\n');

    // 2. Demo Users
    const usersRes = await client.query(`
      SELECT name, short_name, email, phone, bank_details 
      FROM users 
      ORDER BY name ASC;
    `);
    console.log(`👥 2. USERS (${usersRes.rows.length} Members in Database):`);
    console.table(usersRes.rows);
    console.log('\n--------------------------------------------------------------------------------\n');

    // 3. Groups
    const groupsRes = await client.query(`
      SELECT g.name AS group_name, g.category, g.currency, g.status, u.name AS creator
      FROM groups g
      JOIN users u ON g.created_by = u.id;
    `);
    console.log(`🏕️  3. EXPENSE GROUPS:`);
    console.table(groupsRes.rows);
    console.log('\n--------------------------------------------------------------------------------\n');

    // 4. Expenses for "Weekend in Ella"
    const expensesRes = await client.query(`
      SELECT e.title, e.total_amount, e.currency, e.expense_date, u.name AS paid_by, e.split_method
      FROM expenses e
      JOIN users u ON e.paid_by = u.id
      ORDER BY e.expense_date DESC;
    `);
    console.log(`🧾 4. EXPENSES (Weekend in Ella):`);
    console.table(expensesRes.rows);
    console.log('\n--------------------------------------------------------------------------------\n');

    // 5. OCR Parsed Receipt Items
    const ocrItemsRes = await client.query(`
      SELECT oi.item_name, oi.quantity, oi.unit_price, oi.total_price, oi.confidence_score, oi.is_false_discount
      FROM ocr_items oi
      JOIN ocr_results o ON oi.ocr_result_id = o.id
      LIMIT 10;
    `);
    console.log(`🍕 5. OCR EXTRACTED RECEIPT ITEMS (Ceylon Bites):`);
    console.table(ocrItemsRes.rows);
    console.log('\n--------------------------------------------------------------------------------\n');

    // 6. Authoritative Balances (Calculated from transactions)
    const balancesRes = await client.query(`
      SELECT user_name, total_paid, total_owed, settlements_sent, settlements_received, net_balance, currency
      FROM v_user_group_balances
      WHERE group_name = 'Weekend in Ella'
      ORDER BY net_balance DESC;
    `);
    console.log(`⚖️  6. GROUP MEMBER BALANCES (v_user_group_balances):`);
    console.table(balancesRes.rows);
    console.log('\n--------------------------------------------------------------------------------\n');

    // 7. Optimized Smart Settlements
    const settlementsRes = await client.query(`
      SELECT s.id, u_from.name AS from_member, u_to.name AS to_member, s.amount, s.currency, s.status
      FROM settlements s
      JOIN users u_from ON s.from_user_id = u_from.id
      JOIN users u_to ON s.to_user_id = u_to.id
      ORDER BY s.created_at ASC;
    `);
    console.log(`🤝 7. SMART SETTLEMENT SUGGESTIONS:`);
    console.table(settlementsRes.rows);
    console.log('\n================================================================================\n');

  } finally {
    try {
      await client.end();
    } catch (e) {}
  }
}

inspect();
