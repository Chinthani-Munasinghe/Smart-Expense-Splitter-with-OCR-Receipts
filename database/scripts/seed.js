/**
 * Database Seed Runner for SmartSplit
 * Usage: node database/scripts/seed.js
 */

import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRequire = createRequire(path.resolve(__dirname, '../../backend/package.json'));

const pg = backendRequire('pg');
const dotenv = backendRequire('dotenv');

// Load environment variables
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

const seedsDir = path.resolve(__dirname, '../seeds');

export async function runSeeds(customClient = null) {
  const isExternalClient = !!customClient;
  const client = customClient || new pg.Client(dbConfig);

  try {
    if (!isExternalClient) {
      await client.connect();
      console.log(`[SmartSplit DB] Connected to PostgreSQL for seeding`);
    }

    const seedFiles = fs.readdirSync(seedsDir)
      .filter(f => f.endsWith('.sql'))
      .sort();

    console.log(`[SmartSplit DB] Found ${seedFiles.length} seed files`);

    for (const file of seedFiles) {
      console.log(`[SmartSplit DB] Executing seed: ${file}...`);
      const sql = fs.readFileSync(path.join(seedsDir, file), 'utf8');

      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('COMMIT');
        console.log(`[SmartSplit DB] Successfully executed seed: ${file}`);
      } catch (err) {
        await client.query('ROLLBACK');
        console.error(`[SmartSplit DB] Error in seed file ${file}:`, err.message);
        throw err;
      }
    }

    console.log('[SmartSplit DB] All seeds executed successfully.');
    return { seededCount: seedFiles.length };
  } finally {
    if (!isExternalClient) {
      await client.end();
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runSeeds()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[SmartSplit DB] Seeding failed:', err);
      process.exit(1);
    });
}
