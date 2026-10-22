import express from 'express';
import rateLimit from 'express-rate-limit';
import authController from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { validate } from '../middleware/validate.js';
import {
  registerSchema,
  loginSchema,
  changePasswordSchema
} from '../validators/auth.validator.js';

const router = express.Router();

// Rate limiter for authentication endpoints to protect against brute-force attacks
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 25, // limit each IP to 25 auth requests per window
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false,
  message: {
    success: false,
    message: 'Too many authentication attempts from this IP, please try again in 15 minutes.',
    errors: [{ field: 'rateLimit', message: 'Too many authentication requests' }]
  }
});

// 1. Register new user: POST /api/auth/register
router.post('/register', authLimiter, validate(registerSchema), authController.register);

// 2. Login user: POST /api/auth/login
router.post('/login', authLimiter, validate(loginSchema), authController.login);

// 3. Get current authenticated user profile: GET /api/auth/me
router.get('/me', authenticate, authController.getMe);

// 4. Logout user: POST /api/auth/logout
router.post('/logout', authController.logout);

// 5. Change password: PATCH /api/auth/change-password
router.patch(
  '/change-password',
  authenticate,
  validate(changePasswordSchema),
  authController.changePassword
);

export default router;
