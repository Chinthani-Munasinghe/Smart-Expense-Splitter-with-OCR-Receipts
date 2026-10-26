/**
 * Development Database Reset Utility for SmartSplit
 * Usage: node database/scripts/reset.js --confirm-dev-reset
 * WARNING: Destructive command strictly prohibited in production!
 */

import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { runMigrations } from './migrate.js';
import { runSeeds } from './seed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRequire = createRequire(path.resolve(__dirname, '../../backend/package.json'));

const pg = backendRequire('pg');
const dotenv = backendRequire('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../backend/.env') });

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'smartsplit',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
};

async function resetDatabase() {
  if (process.env.NODE_ENV === 'production') {
    console.error('ERROR: reset.js cannot be executed in production environment.');
    process.exit(1);
  }

  const hasConfirmation = process.argv.includes('--confirm-dev-reset') || process.env.SMARTSPLIT_ALLOW_RESET === 'true';
  if (!hasConfirmation) {
    console.error('SAFETY WARNING: Database reset will drop all public tables and schemas.');
    console.error('To proceed, you must pass the --confirm-dev-reset flag:');
    console.error('  node database/scripts/reset.js --confirm-dev-reset');
    process.exit(1);
  }

  const client = new pg.Client(dbConfig);
  try {
    await client.connect();
    console.log(`[SmartSplit DB Reset] Resetting schema on ${dbConfig.database}...`);

    await client.query(`
      DROP SCHEMA IF EXISTS public CASCADE;
      CREATE SCHEMA public;
      GRANT ALL ON SCHEMA public TO CURRENT_USER;
      GRANT ALL ON SCHEMA public TO public;
    `);
    console.log('[SmartSplit DB Reset] Schema public reset successfully.');

    // Re-run migrations and seeds
    await runMigrations(client);
    await runSeeds(client);

    console.log('[SmartSplit DB Reset] Database successfully rebuilt from scratch.');
  } finally {
    await client.end();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  resetDatabase()
    .then(() => process.exit(0))
    .catch(err => {
      console.error('[SmartSplit DB Reset] Reset failed:', err);
      process.exit(1);
    });
}
