import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { newDb } from 'pg-mem';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function setupTestDatabase() {
  const db = newDb({ autoCreateForeignKeyIndices: true });

  // Native functions for pg-mem (impure: true ensures fresh UUID per call)
  db.public.registerFunction({
    name: 'gen_random_uuid',
    returns: db.public.getType('text'),
    impure: true,
    implementation: () => crypto.randomUUID()
  });

  db.public.registerFunction({
    name: 'lower',
    args: [db.public.getType('text')],
    returns: db.public.getType('text'),
    implementation: (str) => (str ? str.toLowerCase() : str)
  });

  db.public.registerFunction({
    name: 'trim',
    args: [db.public.getType('text')],
    returns: db.public.getType('text'),
    implementation: (str) => (str ? str.trim() : str)
  });

  db.public.registerFunction({
    name: 'char_length',
    args: [db.public.getType('text')],
    returns: db.public.getType('integer'),
    implementation: (str) => (str ? str.length : 0)
  });

  const { Client } = db.adapters.createPg();
  const client = new Client();
  await client.connect();

  const migrationsDir = path.resolve(__dirname, '../../database/migrations');
  const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith('.sql')).sort();

  for (const file of files) {
    let sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');

    // Strip line comments
    sql = sql.replace(/--.*$/gm, '');

    // Extract CREATE TYPE statements from DO $$ blocks for pg-mem
    const enumMatches = sql.matchAll(/CREATE TYPE\s+([a-zA-Z_]+)\s+AS\s+ENUM\s*\(([^)]+)\)/gi);
    for (const match of enumMatches) {
      try {
        await client.query(`CREATE TYPE ${match[1]} AS ENUM (${match[2]});`);
      } catch (e) {
        // ignore if already exists
      }
    }

    // Strip procedural blocks and triggers that pg-mem does not support
    sql = sql.replace(/DO \$\$[\s\S]*?\$\$ LANGUAGE plpgsql;/gi, '');
    sql = sql.replace(/DO \$\$[\s\S]*?\$\$;/gi, '');
    sql = sql.replace(/CREATE OR REPLACE FUNCTION[\s\S]*?\$\$ LANGUAGE plpgsql;/gi, '');
    sql = sql.replace(/CREATE TRIGGER[\s\S]*?;/gi, '');
    sql = sql.replace(/DROP TRIGGER[\s\S]*?;/gi, '');

    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    for (const statement of statements) {
      if (statement.toUpperCase().startsWith('CREATE EXTENSION')) continue;
      if (statement.toUpperCase().includes('CREATE TYPE')) continue;

      try {
        await client.query(statement);
      } catch (err) {
        throw new Error(`Migration ${file} failed on statement:\n"${statement.substring(0, 100)}..."\nReason: ${err.message}`);
      }
    }
  }

  return { db, client };
}
