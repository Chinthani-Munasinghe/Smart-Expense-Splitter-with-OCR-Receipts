import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';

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

describe('User API (/api/users)', () => {
  const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_smartsplit_2026_chinthani_branch';
  const mockUserId = '11111111-2222-3333-4444-555555555555';
  let validToken;

  beforeEach(() => {
    vi.clearAllMocks();
    validToken = jwt.sign({ id: mockUserId, email: 'chinthani@example.com' }, JWT_SECRET, {
      expiresIn: '1h'
    });
  });

  describe('PATCH /api/users/me', () => {
    it('should update permitted fields (name, avatar_url) successfully', async () => {
      // 1. authenticate middleware
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [{ id: mockUserId, name: 'Chinthani', email: 'chinthani@example.com' }]
      });

      // 2. update query
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [
          {
            id: mockUserId,
            name: 'Chinthani Munasinghe Updated',
            email: 'chinthani@example.com',
            avatar_url: 'https://example.com/avatar.jpg',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ]
      });

      const res = await request(app)
        .patch('/api/users/me')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          name: 'Chinthani Munasinghe Updated',
          avatar_url: 'https://example.com/avatar.jpg'
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.name).toBe('Chinthani Munasinghe Updated');
      expect(res.body.data.user.avatar_url).toBe('https://example.com/avatar.jpg');
    });

    it('should strictly reject attempts to update forbidden fields like id, email, or role', async () => {
      // 1. authenticate middleware
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [{ id: mockUserId, name: 'Chinthani', email: 'chinthani@example.com' }]
      });

      const res = await request(app)
        .patch('/api/users/me')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          email: 'hacker@example.com', // forbidden field
          role: 'admin' // forbidden field
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('Validation error');
    });

    it('should return 401 when unauthenticated', async () => {
      const res = await request(app)
        .patch('/api/users/me')
        .send({ name: 'Hacker' });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/users/:id', () => {
    it('should retrieve a user profile by ID when authenticated', async () => {
      // 1. authenticate middleware
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [{ id: mockUserId, name: 'Chinthani', email: 'chinthani@example.com' }]
      });

      // 2. getUserById query
      query.mockResolvedValueOnce({
        rowCount: 1,
        rows: [
          {
            id: '22222222-3333-4444-5555-666666666666',
            name: 'Ashan Jayawardena',
            email: 'ashan@example.com',
            avatar_url: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ]
      });

      const res = await request(app)
        .get('/api/users/22222222-3333-4444-5555-666666666666')
        .set('Authorization', `Bearer ${validToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.name).toBe('Ashan Jayawardena');
    });
  });
});
