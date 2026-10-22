import { z } from 'zod';

// Password complexity regex: at least 1 uppercase, 1 lowercase, 1 number
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
const passwordErrorMessage =
  'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number.';

/**
 * Validation schema for user registration
 */
export const registerSchema = z.object({
  name: z
    .string({ required_error: 'Full name is required' })
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters'),
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address'),
  password: z
    .string({ required_error: 'Password is required' })
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(passwordRegex, passwordErrorMessage),
  avatar_url: z
    .string()
    .url('Avatar URL must be a valid URL')
    .optional()
    .or(z.literal(''))
}).strict();

/**
 * Validation schema for user login
 */
export const loginSchema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address'),
  password: z
    .string({ required_error: 'Password is required' })
    .min(1, 'Password is required')
}).strict();

/**
 * Validation schema for profile update (PATCH /api/users/me)
 * Protected fields like id, email, role, password_hash are strictly forbidden
 */
export const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters')
    .optional(),
  avatar_url: z
    .string()
    .url('Avatar URL must be a valid URL')
    .optional()
    .or(z.literal(''))
}).strict();

/**
 * Validation schema for changing password (PATCH /api/auth/change-password)
 */
export const changePasswordSchema = z.object({
  currentPassword: z
    .string({ required_error: 'Current password is required' })
    .min(1, 'Current password is required'),
  newPassword: z
    .string({ required_error: 'New password is required' })
    .min(8, 'New password must be at least 8 characters')
    .max(128, 'New password cannot exceed 128 characters')
    .regex(passwordRegex, passwordErrorMessage)
}).refine((data) => data.currentPassword !== data.newPassword, {
  message: 'New password must be different from current password',
  path: ['newPassword']
});

export default {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  changePasswordSchema
};
