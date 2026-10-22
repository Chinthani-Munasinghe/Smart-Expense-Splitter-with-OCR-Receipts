import app from './app.js';
import { checkDatabaseConnection, closePool } from './config/database.js';

const PORT = parseInt(process.env.PORT || '5000', 10);

const server = app.listen(PORT, async () => {
  console.log('====================================================');
  console.log(`🚀 SmartSplit Backend API Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Auth Endpoints: http://localhost:${PORT}/api/auth`);
  console.log('====================================================');

  // Verify PostgreSQL connection on startup
  const dbStatus = await checkDatabaseConnection();
  if (dbStatus.isConnected) {
    console.log(`\x1b[32m✔ PostgreSQL Database Connected: "${dbStatus.database}"\x1b[0m`);
  } else {
    console.warn(`\x1b[33m⚠ PostgreSQL Database Warning:\x1b[0m ${dbStatus.message}`);
    console.warn('  (Ensure PostgreSQL service is running and credentials in backend/.env match your local setup)');
  }
});

// Graceful Shutdown Handlers
const handleGracefulShutdown = async (signal) => {
  console.log(`\n[${signal}] Received shutdown signal. Closing HTTP server and database pool...`);

  server.close(async () => {
    console.log('[Server] HTTP server closed.');
    await closePool();
    console.log('[Server] Graceful shutdown completed. Exiting.');
    process.exit(0);
  });

  // Force shutdown if taking longer than 10 seconds
  setTimeout(() => {
    console.error('[Server] Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));

export default server;
