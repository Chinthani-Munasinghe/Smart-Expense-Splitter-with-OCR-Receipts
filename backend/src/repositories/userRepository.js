import { query } from '../config/database.js';

export const userRepository = {
  async findById(id, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT u.id, u.name, u.short_name, u.email, u.avatar_url, u.phone, u.bank_details,
             u.is_active, u.email_verified, u.last_login_at, u.created_at, u.updated_at,
             p.default_currency, p.language, p.timezone, p.theme_preference, p.notification_preferences
      FROM users u
      LEFT JOIN user_preferences p ON u.id = p.user_id
      WHERE u.id = $1;
    `;
    const res = await q(sql, [id]);
    return res.rows[0] || null;
  },

  async findByEmail(email, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT id, name, short_name, email, password_hash, avatar_url, phone, bank_details,
             is_active, email_verified, last_login_at, created_at, updated_at
      FROM users
      WHERE email = LOWER(TRIM($1));
    `;
    const res = await q(sql, [email]);
    return res.rows[0] || null;
  },

  async createUser({ name, shortName, email, passwordHash, avatarUrl, phone, bankDetails }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO users (name, short_name, email, password_hash, avatar_url, phone, bank_details)
      VALUES ($1, $2, LOWER(TRIM($3)), $4, $5, $6, $7)
      RETURNING id, name, short_name, email, avatar_url, phone, bank_details, is_active, email_verified, created_at;
    `;
    const res = await q(sql, [
      name,
      shortName || name.split(' ')[0],
      email,
      passwordHash,
      avatarUrl || null,
      phone || null,
      bankDetails || null
    ]);
    const user = res.rows[0];

    // Initialize default preferences
    await q(`
      INSERT INTO user_preferences (user_id)
      VALUES ($1)
      ON CONFLICT (user_id) DO NOTHING;
    `, [user.id]);

    return user;
  },

  async listAll(client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      SELECT id, name, short_name, email, avatar_url, phone, bank_details, is_active, created_at
      FROM users
      ORDER BY name ASC;
    `;
    const res = await q(sql);
    return res.rows;
  },

  async createSession({ userId, refreshTokenHash, ipAddress, userAgent, deviceInfo, expiresAt }, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      INSERT INTO user_sessions (user_id, refresh_token_hash, ip_address, user_agent, device_info, expires_at)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, user_id, expires_at, created_at;
    `;
    const res = await q(sql, [userId, refreshTokenHash, ipAddress || null, userAgent || null, deviceInfo || null, expiresAt]);
    return res.rows[0];
  },

  async revokeSession(sessionId, client = null) {
    const q = client ? client.query.bind(client) : query;
    const sql = `
      UPDATE user_sessions
      SET revoked_at = CURRENT_TIMESTAMP
      WHERE id = $1;
    `;
    await q(sql, [sessionId]);
  }
};
