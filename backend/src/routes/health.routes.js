import express from 'express';
import { checkDatabaseConnection } from '../config/database.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = express.Router();

/**
 * Health Check Endpoint
 * GET /api/health
 */
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const dbStatus = await checkDatabaseConnection();

    res.status(200).json({
      success: true,
      message: 'SmartSplit API server is operational',
      data: {
        status: 'UP',
        service: 'smartsplit-backend',
        branch: 'feature/Chinthani',
        environment: process.env.NODE_ENV || 'development',
        uptimeSeconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString(),
        database: {
          connected: dbStatus.isConnected,
          message: dbStatus.message,
          databaseName: dbStatus.database || null
        }
      }
    });
  })
);

export default router;
