import { createApp } from './app.js';
import { config } from './config/env.js';
import { testConnection } from './config/database.js';

const app = createApp();

async function startServer() {
  const dbHealth = await testConnection();
  if (dbHealth.connected) {
    console.log(`[SmartSplit Backend] Connected to PostgreSQL (${dbHealth.database}) at ${dbHealth.time}`);
  } else {
    console.warn(`[SmartSplit Backend] Database not currently reachable: ${dbHealth.error}`);
    console.warn('[SmartSplit Backend] Starting API server in disconnected mode. Verify PostgreSQL connection.');
  }

  app.listen(config.port, () => {
    console.log(`[SmartSplit Backend] Express API server listening on http://localhost:${config.port}`);
  });
}

startServer();
