import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';

// Mock database query and checkDatabaseConnection
vi.mock('../src/config/database.js', () => ({
  query: vi.fn(),
  checkDatabaseConnection: vi.fn().mockResolvedValue({
    isConnected: true,
    message: 'Database connected successfully',
    database: 'smartsplit_test',
    timestamp: '2026-10-23T00:00:00.000Z'
  }),
  closePool: vi.fn().mockResolvedValue(),
  pool: {
    query: vi.fn(),
    on: vi.fn(),
    end: vi.fn()
  }
}));

import app from '../src/app.js';
import { checkDatabaseConnection } from '../src/config/database.js';

describe('Health Check API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/health should return 200 with operational status and database info', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('UP');
    expect(res.body.data.service).toBe('smartsplit-backend');
    expect(res.body.data.branch).toBe('feature/Chinthani');
    expect(res.body.data.database.connected).toBe(true);
    expect(res.body.data.database.databaseName).toBe('smartsplit_test');
  });

  it('GET /api/health should reflect database down status gracefully', async () => {
    checkDatabaseConnection.mockResolvedValueOnce({
      isConnected: false,
      message: 'Connection refused at localhost:5432',
      code: 'ECONNREFUSED'
    });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('UP');
    expect(res.body.data.database.connected).toBe(false);
    expect(res.body.data.database.message).toContain('Connection refused');
  });

  it('GET /api/nonexistent should return 404 with standardized error response', async () => {
    const res = await request(app).get('/api/nonexistent');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain('Endpoint not found');
  });
});
