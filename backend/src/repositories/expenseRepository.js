import { query } from '../config/database.js';

export const expenseRepository = {
  async findById(expenseId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT e.*, 
             u_payer.name AS payer_name, u_payer.short_name AS payer_short_name, u_payer.avatar_url AS payer_avatar,
             c.name AS category_name, c.icon AS category_icon,
             r.file_name AS receipt_file_name, r.file_url AS receipt_file_url
      FROM expenses e
      JOIN users u_payer ON e.paid_by = u_payer.id
      LEFT JOIN categories c ON e.category_id = c.id
      LEFT JOIN receipts r ON e.receipt_id = r.id
      WHERE e.id = $1;
    `;
    const res = await q(sql, [expenseId]);
    return res.rows[0] || null;
  },

  async listByGroupId(groupId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT * FROM v_expense_summary
      WHERE group_id = $1
      ORDER BY expense_date DESC, created_at DESC;
    `;
    const res = await q(sql, [groupId]);
    return res.rows;
  },

  async createExpense({
    groupId, createdBy, paidBy, title, description, totalAmount,
    currency = 'LKR', expenseDate, categoryId, receiptId, splitMethod = 'EQUAL',
    paymentMethod = 'Cash', notes
  }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO expenses (
        group_id, created_by, paid_by, title, description, total_amount,
        currency, expense_date, category_id, receipt_id, split_method,
        payment_method, notes
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, COALESCE($8, CURRENT_DATE), $9, $10, $11, $12, $13)
      RETURNING *;
    `;
    const res = await q(sql, [
      groupId, createdBy, paidBy, title, description || null, totalAmount,
      currency, expenseDate || null, categoryId || null, receiptId || null, splitMethod,
      paymentMethod, notes || null
    ]);
    return res.rows[0];
  },

  async addParticipants(expenseId, userIds, client = null) {
    const q = client ? client.query.bind(client) : query;
    for (const userId of userIds) {
      await q(`
        INSERT INTO expense_participants (expense_id, user_id)
        VALUES ($1, $2)
        ON CONFLICT (expense_id, user_id) DO NOTHING;
      `, [expenseId, userId]);
    }
  },

  async addShares(expenseId, shares, client = null) {
    const q = client ? client.query.bind(client) : query;
    const results = [];
    for (const share of shares) {
      const sql = `
        INSERT INTO expense_shares (
          expense_id, user_id, amount_owed, percentage, share_count, calculation_method, is_paid
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (expense_id, user_id)
        DO UPDATE SET amount_owed = EXCLUDED.amount_owed, percentage = EXCLUDED.percentage,
                      share_count = EXCLUDED.share_count, calculation_method = EXCLUDED.calculation_method,
                      is_paid = EXCLUDED.is_paid
        RETURNING *;
      `;
      const res = await q(sql, [
        expenseId, share.userId, share.amountOwed, share.percentage || null,
        share.shareCount || null, share.calculationMethod || 'EQUAL', !!share.isPaid
      ]);
      results.push(res.rows[0]);
    }
    return results;
  },

  async addItems(expenseId, items, client = null) {
    const q = client ? client.query.bind(client) : query;
    const createdItems = [];
    for (const item of items) {
      const sql = `
        INSERT INTO expense_items (
          expense_id, name, description, quantity, unit_price, total_price, category, tax_amount, discount_amount
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *;
      `;
      const res = await q(sql, [
        expenseId, item.name, item.description || null, item.quantity || 1,
        item.unitPrice, item.totalPrice, item.category || null,
        item.taxAmount || 0, item.discountAmount || 0
      ]);
      createdItems.push(res.rows[0]);
    }
    return createdItems;
  },

  async addItemAssignments(assignments, client = null) {
    const q = client ? client.query.bind(client) : query;
    for (const assign of assignments) {
      await q(`
        INSERT INTO item_assignments (expense_item_id, user_id, quantity, assigned_amount)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (expense_item_id, user_id)
        DO UPDATE SET quantity = EXCLUDED.quantity, assigned_amount = EXCLUDED.assigned_amount;
      `, [assign.expenseItemId, assign.userId, assign.quantity || 1, assign.assignedAmount]);
    }
  },

  async getExpenseShares(expenseId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT es.*, u.name AS user_name, u.short_name AS user_short_name, u.avatar_url
      FROM expense_shares es
      JOIN users u ON es.user_id = u.id
      WHERE es.expense_id = $1
      ORDER BY es.amount_owed DESC;
    `;
    const res = await q(sql, [expenseId]);
    return res.rows;
  },

  async getExpenseItems(expenseId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT ei.*,
             COALESCE(
               json_agg(
                 json_build_object(
                   'assignment_id', ia.id,
                   'user_id', ia.user_id,
                   'user_name', u.name,
                   'quantity', ia.quantity,
                   'assigned_amount', ia.assigned_amount
                 )
               ) FILTER (WHERE ia.id IS NOT NULL),
               '[]'::json
             ) AS assignments
      FROM expense_items ei
      LEFT JOIN item_assignments ia ON ei.id = ia.expense_item_id
      LEFT JOIN users u ON ia.user_id = u.id
      WHERE ei.expense_id = $1
      GROUP BY ei.id
      ORDER BY ei.created_at ASC;
    `;
    const res = await q(sql, [expenseId]);
    return res.rows;
  }
};
