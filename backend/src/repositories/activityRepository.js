import { query } from '../config/database.js';

export const activityRepository = {
  async log({
    groupId = null, userId = null, actionType, entityType, entityId = null,
    description, reference = null, badgeType = 'indigo', metadata = {}
  }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO activity_history (
        group_id, user_id, action_type, entity_type, entity_id, description, reference, badge_type, metadata
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *;
    `;
    const res = await q(sql, [
      groupId, userId, actionType, entityType, entityId, description, reference, badgeType, JSON.stringify(metadata)
    ]);
    return res.rows[0];
  },

  async listByGroupId(groupId, limit = 50, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT ah.*, u.name AS user_name, u.avatar_url AS user_avatar
      FROM activity_history ah
      LEFT JOIN users u ON ah.user_id = u.id
      WHERE ah.group_id = $1
      ORDER BY ah.created_at DESC
      LIMIT $2;
    `;
    const res = await q(sql, [groupId, limit]);
    return res.rows;
  },

  async listRecentGlobal(limit = 20, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT ah.*, g.name AS group_name, u.name AS user_name, u.avatar_url AS user_avatar
      FROM activity_history ah
      LEFT JOIN groups g ON ah.group_id = g.id
      LEFT JOIN users u ON ah.user_id = u.id
      ORDER BY ah.created_at DESC
      LIMIT $1;
    `;
    const res = await q(sql, [limit]);
    return res.rows;
  }
};
