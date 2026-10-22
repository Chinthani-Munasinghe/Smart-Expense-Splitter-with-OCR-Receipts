import authService from '../services/auth.service.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Update authenticated user's profile
 * PATCH /api/users/me
 */
export const updateProfile = asyncHandler(async (req, res) => {
  const updatedUser = await authService.updateUserProfile(req.user.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      user: updatedUser
    }
  });
});

/**
 * Retrieve public profile of a user by ID
 * GET /api/users/:id
 */
export const getUserById = asyncHandler(async (req, res) => {
  const user = await authService.getUserById(req.params.id);

  res.status(200).json({
    success: true,
    message: 'User profile retrieved successfully',
    data: {
      user
    }
  });
});

export default {
  updateProfile,
  getUserById
};
