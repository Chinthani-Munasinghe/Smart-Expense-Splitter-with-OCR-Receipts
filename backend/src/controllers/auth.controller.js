import authService from '../services/auth.service.js';
import asyncHandler from '../utils/asyncHandler.js';

// Cookie options for secure token delivery
const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === 'true' || process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  maxAge: 24 * 60 * 60 * 1000 // 24 hours
});

/**
 * Register a new user
 * POST /api/auth/register
 */
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, avatar_url } = req.body;
  const { user, token } = await authService.registerUser({ name, email, password, avatar_url });

  // Attach HTTP-only cookie
  res.cookie('token', token, getCookieOptions());

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user,
      token
    }
  });
});

/**
 * Authenticate existing user
 * POST /api/auth/login
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, token } = await authService.loginUser({ email, password });

  // Attach HTTP-only cookie
  res.cookie('token', token, getCookieOptions());

  res.status(200).json({
    success: true,
    message: 'Logged in successfully',
    data: {
      user,
      token
    }
  });
});

/**
 * Get currently authenticated user profile
 * GET /api/auth/me
 */
export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Authenticated user profile retrieved successfully',
    data: {
      user: req.user
    }
  });
});

/**
 * Log out user by clearing the session cookie
 * POST /api/auth/logout
 */
export const logout = asyncHandler(async (req, res) => {
  const { maxAge, ...clearOptions } = getCookieOptions();
  res.clearCookie('token', clearOptions);

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
    data: null
  });
});

/**
 * Change authenticated user's password
 * PATCH /api/auth/change-password
 */
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  await authService.changeUserPassword(req.user.id, currentPassword, newPassword);

  res.status(200).json({
    success: true,
    message: 'Password changed successfully',
    data: null
  });
});

export default {
  register,
  login,
  getMe,
  logout,
  changePassword
};
