import express from 'express';
import userController from '../controllers/user.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import { updateProfileSchema } from '../validators/auth.validator.js';

const router = express.Router();

// All user routes require authentication
router.use(authenticate);

// 1. Update current authenticated user profile: PATCH /api/users/me
router.patch('/me', validate(updateProfileSchema), userController.updateProfile);

// 2. Get user by ID: GET /api/users/:id
router.get('/:id', userController.getUserById);

export default router;
