import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool, checkDatabaseConnection } from '../src/config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runMigrations() {
  console.log('----------------------------------------------------');
  console.log('SmartSplit Database Migration Runner');
  console.log('Branch: feature/Chinthani');
  console.log('----------------------------------------------------');

  // Verify connection first
  const connection = await checkDatabaseConnection();
  if (!connection.isConnected) {
    console.error('\x1b[31m[Migration Error]\x1b[0m Cannot connect to PostgreSQL database.');
    console.error(`Detail: ${connection.message}`);
    console.error('\nTroubleshooting Checklist:');
    console.error(' 1. Ensure PostgreSQL is installed and service is started.');
    console.error(' 2. Verify database name "smartsplit" exists (CREATE DATABASE smartsplit;).');
    console.error(' 3. Check credentials in backend/.env (DB_USER, DB_PASSWORD, DB_PORT).');
    return false;
  }

  console.log(`\x1b[32m✔\x1b[0m Connected to database: "${connection.database}"`);

  const client = await pool.connect();
  try {
    // 1. Create migration tracking table
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        applied_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Read all SQL files from migrations directory
    const migrationsDir = path.join(__dirname, 'migrations');
    if (!fs.existsSync(migrationsDir)) {
      fs.mkdirSync(migrationsDir, { recursive: true });
    }

    const files = fs.readdirSync(migrationsDir)
      .filter(f => f.endsWith('.sql'))
      .sort();

    if (files.length === 0) {
      console.log('No migration files found in database/migrations.');
      return true;
    }

    // 3. Check already applied migrations
    const appliedResult = await client.query('SELECT name FROM schema_migrations');
    const appliedSet = new Set(appliedResult.rows.map(r => r.name));

    let executedCount = 0;

    for (const file of files) {
      if (appliedSet.has(file)) {
        console.log(`- [Skipped] Already applied: ${file}`);
        continue;
      }

      console.log(`\x1b[34m→ Applying migration:\x1b[0m ${file}...`);
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf-8');

      // Execute within transaction
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
        await client.query('COMMIT');
        console.log(`\x1b[32m✔ Applied:\x1b[0m ${file}`);
        executedCount++;
      } catch (migrationErr) {
        await client.query('ROLLBACK');
        console.error(`\x1b[31m✖ Failed migration [${file}]:\x1b[0m`, migrationErr.message);
        throw migrationErr;
      }
    }

    console.log(`\n\x1b[32m✔ Migrations complete!\x1b[0m ${executedCount} new migration(s) applied.`);
    return true;
  } catch (err) {
    console.error('\x1b[31m[Migration Runner Aborted]\x1b[0m', err.message);
    return false;
  } finally {
    client.release();
  }
}

// If executed directly from command line (node database/migrate.js)
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runMigrations()
    .then((success) => {
      pool.end();
      process.exit(success ? 0 : 1);
    })
    .catch((err) => {
      console.error('Fatal error during migration:', err);
      pool.end();
      process.exit(1);
    });
}
