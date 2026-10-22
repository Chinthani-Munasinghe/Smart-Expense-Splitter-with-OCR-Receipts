import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../config/database.js';
import AppError from '../utils/AppError.js';

/**
 * Generate a signed JSON Web Token
 * @param {Object} user - Safe user object containing id and email
 * @returns {string} Signed JWT
 */
export const generateToken = (user) => {
  const secret = process.env.JWT_SECRET || 'super_secret_jwt_key_smartsplit_2026_chinthani_branch';
  const expiresIn = process.env.JWT_EXPIRES_IN || '1d';

  return jwt.sign(
    {
      id: user.id,
      email: user.email
    },
    secret,
    { expiresIn }
  );
};

/**
 * Register a new user
 * @param {Object} params
 * @param {string} params.name
 * @param {string} params.email
 * @param {string} params.password
 * @param {string} [params.avatar_url]
 * @returns {Promise<{ user: Object, token: string }>}
 */
export const registerUser = async ({ name, email, password, avatar_url = null }) => {
  const normalizedEmail = email.trim().toLowerCase();

  // 1. Check if email is already registered
  const existingUser = await query(
    'SELECT id FROM users WHERE LOWER(email) = $1',
    [normalizedEmail]
  );

  if (existingUser.rowCount > 0) {
    throw new AppError('An account with this email address already exists', 409, [
      { field: 'email', message: 'Email is already registered' }
    ]);
  }

  // 2. Hash password with bcrypt
  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10);
  const passwordHash = await bcrypt.hash(password, saltRounds);

  // 3. Insert new user into PostgreSQL
  const insertResult = await query(
    `INSERT INTO users (name, email, password_hash, avatar_url)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, avatar_url, created_at, updated_at`,
    [name.trim(), normalizedEmail, passwordHash, avatar_url || null]
  );

  const newUser = insertResult.rows[0];

  // 4. Generate JWT
  const token = generateToken(newUser);

  return { user: newUser, token };
};

/**
 * Authenticate an existing user
 * @param {Object} params
 * @param {string} params.email
 * @param {string} params.password
 * @returns {Promise<{ user: Object, token: string }>}
 */
export const loginUser = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();

  // 1. Retrieve user by email including password_hash
  const result = await query(
    `SELECT id, name, email, password_hash, avatar_url, created_at, updated_at
     FROM users
     WHERE LOWER(email) = $1`,
    [normalizedEmail]
  );

  if (result.rowCount === 0) {
    // Generic error message to prevent account enumeration
    throw new AppError('Invalid email or password', 401);
  }

  const userRecord = result.rows[0];

  // 2. Compare password against stored hash
  const isMatch = await bcrypt.compare(password, userRecord.password_hash);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  // 3. Strip password_hash before returning safe user object
  const { password_hash, ...safeUser } = userRecord;

  // 4. Generate JWT
  const token = generateToken(safeUser);

  return { user: safeUser, token };
};

/**
 * Retrieve user public profile by ID
 * @param {string} userId
 * @returns {Promise<Object>}
 */
export const getUserById = async (userId) => {
  const result = await query(
    'SELECT id, name, email, avatar_url, created_at, updated_at FROM users WHERE id = $1',
    [userId]
  );

  if (result.rowCount === 0) {
    throw new AppError('User profile not found', 404);
  }

  return result.rows[0];
};

/**
 * Update user's permitted profile fields (name, avatar_url)
 * @param {string} userId
 * @param {Object} updates
 * @returns {Promise<Object>} Safe updated user object
 */
export const updateUserProfile = async (userId, updates) => {
  const allowedFields = ['name', 'avatar_url'];
  const updateEntries = Object.entries(updates).filter(
    ([key, value]) => allowedFields.includes(key) && value !== undefined
  );

  if (updateEntries.length === 0) {
    return getUserById(userId);
  }

  const setClauses = [];
  const values = [];

  updateEntries.forEach(([key, value], index) => {
    setClauses.push(`${key} = $${index + 1}`);
    values.push(key === 'name' ? value.trim() : value);
  });

  values.push(userId);
  const sql = `
    UPDATE users
    SET ${setClauses.join(', ')}, updated_at = CURRENT_TIMESTAMP
    WHERE id = $${values.length}
    RETURNING id, name, email, avatar_url, created_at, updated_at
  `;

  const result = await query(sql, values);
  if (result.rowCount === 0) {
    throw new AppError('User not found', 404);
  }

  return result.rows[0];
};

/**
 * Change password for authenticated user
 * @param {string} userId
 * @param {string} currentPassword
 * @param {string} newPassword
 * @returns {Promise<void>}
 */
export const changeUserPassword = async (userId, currentPassword, newPassword) => {
  // 1. Fetch user password hash
  const result = await query('SELECT password_hash FROM users WHERE id = $1', [userId]);
  if (result.rowCount === 0) {
    throw new AppError('User not found', 404);
  }

  const { password_hash } = result.rows[0];

  // 2. Verify current password
  const isMatch = await bcrypt.compare(currentPassword, password_hash);
  if (!isMatch) {
    throw new AppError('The current password you provided is incorrect', 400, [
      { field: 'currentPassword', message: 'Current password is incorrect' }
    ]);
  }

  // 3. Hash and store new password
  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10);
  const newHash = await bcrypt.hash(newPassword, saltRounds);

  await query(
    'UPDATE users SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
    [newHash, userId]
  );
};

export default {
  generateToken,
  registerUser,
  loginUser,
  getUserById,
  updateUserProfile,
  changeUserPassword
};
