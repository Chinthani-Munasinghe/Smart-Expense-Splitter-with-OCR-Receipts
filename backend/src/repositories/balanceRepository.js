import { query } from '../config/database.js';

export const balanceRepository = {
  /**
   * Retrieves authoritative member balances for a group calculated directly from transactions.
   */
  async getGroupBalances(groupId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT ugb.*, u.avatar_url, u.bank_details, u.email
      FROM v_user_group_balances ugb
      JOIN users u ON ugb.user_id = u.id
      WHERE ugb.group_id = $1
      ORDER BY ugb.net_balance DESC;
    `;
    const res = await q(sql, [groupId]);
    return res.rows;
  },

  /**
   * Calculates overall dashboard balance metrics for a specific user across all groups.
   */
  async getUserTotalBalances(userId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT 
        COALESCE(SUM(CASE WHEN net_balance > 0 THEN net_balance ELSE 0 END), 0.00) AS owed_to_you,
        COALESCE(SUM(CASE WHEN net_balance < 0 THEN ABS(net_balance) ELSE 0 END), 0.00) AS you_owe,
        COALESCE(SUM(net_balance), 0.00) AS net_balance,
        'LKR' AS currency
      FROM v_user_group_balances
      WHERE user_id = $1;
    `;
    const res = await q(sql, [userId]);
    return res.rows[0];
  },

  /**
   * Syncs calculated balances into the member_balances cache table.
   */
  async syncMemberBalanceCache(groupId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO member_balances (group_id, user_id, total_paid, total_owed, net_balance, last_calculated_at)
      SELECT group_id, user_id, total_paid, total_owed, net_balance, CURRENT_TIMESTAMP
      FROM v_user_group_balances
      WHERE group_id = $1
      ON CONFLICT (group_id, user_id)
      DO UPDATE SET 
        total_paid = EXCLUDED.total_paid,
        total_owed = EXCLUDED.total_owed,
        net_balance = EXCLUDED.net_balance,
        last_calculated_at = CURRENT_TIMESTAMP;
    `;
    await q(sql, [groupId]);
  },

  /**
   * Creates an immutable point-in-time snapshot for audit / historical reporting.
   */
  async createSnapshot(groupId, cycleId = null, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO balance_snapshots (group_id, user_id, snapshot_date, total_paid, total_owed, net_balance, settlement_cycle_id)
      SELECT group_id, user_id, CURRENT_DATE, total_paid, total_owed, net_balance, $2
      FROM v_user_group_balances
      WHERE group_id = $1;
    `;
    await q(sql, [groupId, cycleId]);
  }
};
