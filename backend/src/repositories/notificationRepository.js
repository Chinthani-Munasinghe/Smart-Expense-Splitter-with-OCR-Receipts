import { query } from '../config/database.js';

export const notificationRepository = {
  async create({
    userId, type, title, message, relatedEntityType = null, relatedEntityId = null
  }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO notifications (user_id, type, title, message, related_entity_type, related_entity_id)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    const res = await q(sql, [userId, type, title, message, relatedEntityType, relatedEntityId]);
    return res.rows[0];
  },

  async listForUser(userId, limit = 50, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT * FROM notifications
      WHERE user_id = $1
      ORDER BY created_at DESC
      LIMIT $2;
    `;
    const res = await q(sql, [userId, limit]);
    return res.rows;
  },

  async markAsRead(notificationId, userId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      UPDATE notifications
      SET is_read = true, read_at = CURRENT_TIMESTAMP
      WHERE id = $1 AND user_id = $2
      RETURNING *;
    `;
    const res = await q(sql, [notificationId, userId]);
    return res.rows[0];
  },

  async markAllAsRead(userId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      UPDATE notifications
      SET is_read = true, read_at = CURRENT_TIMESTAMP
      WHERE user_id = $1 AND is_read = false;
    `;
    const res = await q(sql, [userId]);
    return res.rowCount;
  }
};
