import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Mock the database layer
vi.mock('../src/config/database.js', () => ({
  query: vi.fn(),
  checkDatabaseConnection: vi.fn().mockResolvedValue({ isConnected: true }),
  closePool: vi.fn().mockResolvedValue(),
  pool: {
    query: vi.fn(),
    on: vi.fn(),
    end: vi.fn()
  }
}));

import app from '../src/app.js';
import { query } from '../src/config/database.js';

describe('Authentication API (/api/auth)', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_smartsplit_2026_chinthani_branch';
  const mockUserId = '11111111-2222-3333-4444-555555555555';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user successfully with safe public response and JWT', async () => {
      // Mock 1: Check existing email (returns 0 rows)
      query.mockResolvedValueOnce({ rowCount: 0, rows: [] });

      // Mock 2: Insert into users table
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [
          {
            id: mockUserId,
            name: 'Chinthani Munasinghe',
            email: 'chinthani@example.com',
            avatar_url: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ]
      });

      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Chinthani Munasinghe',
          email: 'Chinthani@Example.com', // Test email normalization
          password: 'Password123!'
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.id).toBe(mockUserId);
      expect(res.body.data.user.email).toBe('chinthani@example.com');
      expect(res.body.data.user.password_hash).toBeUndefined(); // Never expose hash!
      expect(res.body.data.token).toBeDefined();

      // Check cookie header
      const cookies = res.headers['set-cookie'];
      expect(cookies).toBeDefined();
      expect(cookies[0]).toContain('token=');
      expect(cookies[0]).toContain('HttpOnly');
    });

    it('should reject registration if email is already registered (409 Conflict)', async () => {
      // Mock existing email found
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [{ id: 'existing-id' }]
      });

      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Duplicate User',
          email: 'duplicate@example.com',
          password: 'Password123!'
        });

      expect(res.status).toBe(409);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('already exists');
    });

    it('should fail validation on invalid input (short password, missing name)', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'invalid-email-format',
          password: 'short'
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors).toBeDefined();
      expect(res.body.errors.length).toBeGreaterThan(0);
    });
  });

  describe('POST /api/auth/login', () => {
    it('should authenticate user with valid credentials and return JWT', async () => {
      const hashedPassword = await bcrypt.hash('Password123!', 10);

      // Mock user found in database
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [
          {
            id: mockUserId,
            name: 'Chinthani Munasinghe',
            email: 'chinthani@example.com',
            password_hash: hashedPassword,
            avatar_url: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ]
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'chinthani@example.com',
          password: 'Password123!'
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.id).toBe(mockUserId);
      expect(res.body.data.user.password_hash).toBeUndefined();
      expect(res.body.data.token).toBeDefined();
    });

    it('should reject login with incorrect password (401)', async () => {
      const hashedPassword = await bcrypt.hash('CorrectPassword123!', 10);

      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [
          {
            id: mockUserId,
            name: 'Chinthani',
            email: 'chinthani@example.com',
            password_hash: hashedPassword
          }
        ]
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'chinthani@example.com',
          password: 'WrongPassword123!'
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Invalid email or password');
    });

    it('should reject login for non-existent user with generic 401 error', async () => {
      query.mockResolvedValueOnce({ rowCount: 0, rows: [] });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'Password123!'
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Invalid email or password');
    });
  });

  describe('GET /api/auth/me', () => {
    it('should return public profile when authenticated with valid Bearer token', async () => {
      const validToken = jwt.sign({ id: mockUserId, email: 'chinthani@example.com' }, JWT_SECRET, {
        expiresIn: '1h'
      });

      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [
          {
            id: mockUserId,
            name: 'Chinthani Munasinghe',
            email: 'chinthani@example.com',
            avatar_url: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ]
      });

      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${validToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.id).toBe(mockUserId);
      expect(res.body.data.user.email).toBe('chinthani@example.com');
    });

    it('should reject request when token is missing (401)', async () => {
      const res = await request(app).get('/api/auth/me');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('Authentication required');
    });

    it('should reject request when token is invalid or tampered (401)', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid.tampered.token');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/auth/logout', () => {
    it('should clear token cookie and return success message', async () => {
      const res = await request(app).post('/api/auth/logout');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Logged out successfully');

      const cookies = res.headers['set-cookie'];
      expect(cookies).toBeDefined();
      expect(cookies[0]).toMatch(/token=;/);
    });
  });

  describe('PATCH /api/auth/change-password', () => {
    it('should change password successfully when current password is valid', async () => {
      const validToken = jwt.sign({ id: mockUserId, email: 'chinthani@example.com' }, JWT_SECRET, {
        expiresIn: '1h'
      });
      const oldHashedPassword = await bcrypt.hash('OldPassword123!', 10);

      // 1. authenticate middleware DB call
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [{ id: mockUserId, name: 'Chinthani', email: 'chinthani@example.com' }]
      });

      // 2. Fetch current password hash
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [{ password_hash: oldHashedPassword }]
      });

      // 3. Update new password
      query.mockResolvedValueOnce({ rowCount: 1 });

      const res = await request(app)
        .patch('/api/auth/change-password')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          currentPassword: 'OldPassword123!',
          newPassword: 'BrandNewPassword123!'
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Password changed successfully');
    });

    it('should reject password change if current password does not match', async () => {
      const validToken = jwt.sign({ id: mockUserId, email: 'chinthani@example.com' }, JWT_SECRET, {
        expiresIn: '1h'
      });
      const oldHashedPassword = await bcrypt.hash('RealPassword123!', 10);

      // 1. authenticate middleware
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [{ id: mockUserId, name: 'Chinthani', email: 'chinthani@example.com' }]
      });

      // 2. Fetch password hash
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [{ password_hash: oldHashedPassword }]
      });

      const res = await request(app)
        .patch('/api/auth/change-password')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          currentPassword: 'WrongPassword123!',
          newPassword: 'BrandNewPassword123!'
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('current password you provided is incorrect');
    });
  });
});
