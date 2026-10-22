import jwt from 'jsonwebtoken';
import { query } from '../config/database.js';
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Authentication Middleware
 * Validates JWT from Authorization header or HTTP-only cookie
 * Populates req.user with authenticated user record from PostgreSQL
 */
export const authenticate = asyncHandler(async (req, res, next) => {
  let token = null;

  // 1. Check Authorization Bearer header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }
  // 2. Check HTTP-only cookie fallback
  else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return next(new AppError('Authentication required. Please sign in to continue.', 401));
  }

  // 3. Verify JWT signature & expiration
  const jwtSecret = process.env.JWT_SECRET || 'super_secret_jwt_key_smartsplit_2026_chinthani_branch';
  let decoded;
  try {
    decoded = jwt.verify(token, jwtSecret);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return next(new AppError('Your session has expired. Please sign in again.', 401));
    }
    return next(new AppError('Invalid authentication token.', 401));
  }

  // 4. Verify user exists in PostgreSQL
  const userResult = await query(
    'SELECT id, name, email, avatar_url, created_at, updated_at FROM users WHERE id = $1',
    [decoded.id]
  );

  if (userResult.rowCount === 0) {
    return next(new AppError('The user account associated with this token no longer exists.', 401));
  }

  // 5. Attach safe user object to request
  req.user = userResult.rows[0];
  next();
});

export default authenticate;
