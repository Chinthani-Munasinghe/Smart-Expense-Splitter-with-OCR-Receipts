import { query } from '../config/database.js';

export const groupRepository = {
  async findById(groupId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT g.id, g.name, g.slug, g.description, g.created_by, g.currency, g.category,
             g.image_url, g.status, g.created_at, g.updated_at,
             u.name AS creator_name,
             (SELECT COUNT(*) FROM group_members gm WHERE gm.group_id = g.id AND gm.status = 'ACTIVE') AS members_count,
             COALESCE((SELECT SUM(e.total_amount) FROM expenses e WHERE e.group_id = g.id AND e.status = 'ACTIVE'), 0.00) AS total_expenses
      FROM groups g
      JOIN users u ON g.created_by = u.id
      WHERE g.id = $1;
    `;
    const res = await q(sql, [groupId]);
    return res.rows[0] || null;
  },

  async createGroup({ name, slug, description, createdBy, currency = 'LKR', category = 'Travel & Trip', imageUrl }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const computedSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const sql = `
      INSERT INTO groups (name, slug, description, created_by, currency, category, image_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *;
    `;
    const res = await q(sql, [name, computedSlug, description || null, createdBy, currency, category, imageUrl || null]);
    const group = res.rows[0];

    // Automatically add creator as OWNER
    await q(`
      INSERT INTO group_members (group_id, user_id, role, status)
      VALUES ($1, $2, 'OWNER', 'ACTIVE');
    `, [group.id, createdBy]);

    return group;
  },

  async listGroupsForUser(userId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT g.id, g.name, g.slug, g.description, g.currency, g.category, g.image_url, g.status, g.created_at,
             gm.role AS user_role,
             (SELECT COUNT(*) FROM group_members m WHERE m.group_id = g.id AND m.status = 'ACTIVE') AS members_count,
             COALESCE((SELECT SUM(total_amount) FROM expenses e WHERE e.group_id = g.id AND e.status = 'ACTIVE'), 0.00) AS total_spending,
             COALESCE((
               SELECT net_balance FROM v_user_group_balances ugb
               WHERE ugb.group_id = g.id AND ugb.user_id = $1
             ), 0.00) AS user_net_balance
      FROM groups g
      JOIN group_members gm ON g.id = gm.group_id
      WHERE gm.user_id = $1 AND g.status = 'ACTIVE'
      ORDER BY g.created_at DESC;
    `;
    const res = await q(sql, [userId]);
    return res.rows;
  },

  async addMember({ groupId, userId, role = 'MEMBER', status = 'ACTIVE' }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO group_members (group_id, user_id, role, status)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (group_id, user_id) 
      DO UPDATE SET role = EXCLUDED.role, status = EXCLUDED.status
      RETURNING *;
    `;
    const res = await q(sql, [groupId, userId, role, status]);
    return res.rows[0];
  },

  async removeMember(groupId, userId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      DELETE FROM group_members
      WHERE group_id = $1 AND user_id = $2;
    `;
    const res = await q(sql, [groupId, userId]);
    return res.rowCount > 0;
  },

  async getMembers(groupId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT * FROM v_group_members
      WHERE group_id = $1
      ORDER BY role = 'OWNER' DESC, role = 'ADMIN' DESC, user_name ASC;
    `;
    const res = await q(sql, [groupId]);
    return res.rows;
  },

  async isMember(groupId, userId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT 1 FROM group_members
      WHERE group_id = $1 AND user_id = $2 AND status = 'ACTIVE';
    `;
    const res = await q(sql, [groupId, userId]);
    return (res.rowCount || 0) > 0;
  }
};
