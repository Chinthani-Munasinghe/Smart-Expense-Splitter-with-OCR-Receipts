/**
 * Database Migration Runner for SmartSplit
 * Usage: node database/scripts/migrate.js
 */

import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRequire = createRequire(path.resolve(__dirname, '../../backend/package.json'));

const pg = backendRequire('pg');
const dotenv = backendRequire('dotenv');

// Load environment variables from backend or root .env
const envPaths = [
  path.resolve(__dirname, '../../backend/.env'),
  path.resolve(__dirname, '../../.env')
];

for (const p of envPaths) {
  if (fs.existsSync(p)) {
    dotenv.config({ path: p });
    break;
  }
}

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'smartsplit',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
};

const migrationsDir = path.resolve(__dirname, '../migrations');

export async function runMigrations(customClient = null) {
  const isExternalClient = !!customClient;
  const client = customClient || new pg.Client(dbConfig);

  try {
    if (!isExternalClient) {
      await client.connect();
      console.log(`[SmartSplit DB] Connected to PostgreSQL at ${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`);
    }

    // 1. Ensure migrations tracking table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id SERIAL PRIMARY KEY,
        version VARCHAR(255) NOT NULL UNIQUE,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Fetch applied migrations
    const { rows: appliedRows } = await client.query('SELECT version FROM schema_migrations ORDER BY id ASC;');
    const appliedVersions = new Set(appliedRows.map(r => r.version));

    // 3. Read migration files
    const allFiles = fs.readdirSync(migrationsDir)
      .filter(f => f.endsWith('.sql'))
      .sort();

    console.log(`[SmartSplit DB] Found ${allFiles.length} migration files in ${migrationsDir}`);

    let appliedCount = 0;
    for (const file of allFiles) {
      if (appliedVersions.has(file)) {
        continue;
      }

      console.log(`[SmartSplit DB] Applying migration: ${file}...`);
      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');

      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (version) VALUES ($1);', [file]);
        await client.query('COMMIT');
        console.log(`[SmartSplit DB] Successfully applied: ${file}`);
        appliedCount++;
      } catch (err) {
        await client.query('ROLLBACK');
        console.error(`[SmartSplit DB] Error applying migration ${file}:`, err.message);
        throw err;
      }
    }

    if (appliedCount === 0) {
      console.log('[SmartSplit DB] Database schema is already up to date.');
    } else {
      console.log(`[SmartSplit DB] Successfully applied ${appliedCount} new migrations.`);
    }

    return { total: allFiles.length, applied: appliedCount };
  } finally {
    if (!isExternalClient) {
      await client.end();
    }
  }
}

// CLI execution check
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runMigrations()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[SmartSplit DB] Migration failed:', err);
      process.exit(1);
    });
}
