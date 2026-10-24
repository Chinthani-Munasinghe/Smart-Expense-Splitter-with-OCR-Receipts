import { query } from '../config/database.js';

export const settlementRepository = {
  async findById(settlementId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT s.*, 
             u_from.name AS from_user_name, u_from.short_name AS from_user_short_name, u_from.avatar_url AS from_user_avatar, u_from.bank_details AS from_user_bank,
             u_to.name AS to_user_name, u_to.short_name AS to_user_short_name, u_to.avatar_url AS to_user_avatar, u_to.bank_details AS to_user_bank
      FROM settlements s
      JOIN users u_from ON s.from_user_id = u_from.id
      JOIN users u_to ON s.to_user_id = u_to.id
      WHERE s.id = $1;
    `;
    const res = await q(sql, [settlementId]);
    return res.rows[0] || null;
  },

  async listByGroupId(groupId, status = null, client = null) {
    const q = client ? client.query.bind(client) : query;
    let sql = `
      SELECT s.*, 
             u_from.name AS from_user_name, u_from.short_name AS from_user_short_name,
             u_to.name AS to_user_name, u_to.short_name AS to_user_short_name,
             sp.reference AS payment_reference, sp.payment_method, sp.paid_at AS payment_date
      FROM settlements s
      JOIN users u_from ON s.from_user_id = u_from.id
      JOIN users u_to ON s.to_user_id = u_to.id
      LEFT JOIN settlement_payments sp ON s.id = sp.settlement_id
      WHERE s.group_id = $1
    `;
    const params = [groupId];
    if (status) {
      sql += ' AND s.status = $2';
      params.push(status);
    }
    sql += ' ORDER BY s.created_at DESC;';
    const res = await q(sql, params);
    return res.rows;
  },

  async createSettlement({ groupId, fromUserId, toUserId, amount, currency = 'LKR', status = 'SUGGESTED' }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO settlements (group_id, from_user_id, to_user_id, amount, currency, status)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    const res = await q(sql, [groupId, fromUserId, toUserId, amount, currency, status]);
    return res.rows[0];
  },

  async updateSettlementStatus(settlementId, status, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      UPDATE settlements
      SET status = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING *;
    `;
    const res = await q(sql, [status, settlementId]);
    return res.rows[0];
  },

  async recordPayment({
    settlementId, paidBy, receivedBy, amount, paymentMethod = 'BANK_TRANSFER',
    reference, notes, status = 'COMPLETED'
  }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO settlement_payments (
        settlement_id, paid_by, received_by, amount, payment_method, reference, notes, status, confirmed_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, CASE WHEN $8 = 'COMPLETED' THEN CURRENT_TIMESTAMP ELSE NULL END)
      RETURNING *;
    `;
    const res = await q(sql, [
      settlementId, paidBy, receivedBy, amount, paymentMethod, reference || null, notes || null, status
    ]);

    // Also update parent settlement status to COMPLETED if payment succeeded
    if (status === 'COMPLETED') {
      await q(`
        UPDATE settlements
        SET status = 'COMPLETED', updated_at = CURRENT_TIMESTAMP
        WHERE id = $1;
      `, [settlementId]);
    }

    return res.rows[0];
  }
};
