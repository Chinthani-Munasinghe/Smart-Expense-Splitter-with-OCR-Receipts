import pg from 'pg';
import { config } from './env.js';

const { Pool } = pg;

let pool = null;

export function getPool() {
  if (!pool) {
    pool = new Pool({
      host: config.db.host,
      port: config.db.port,
      database: config.db.name,
      user: config.db.user,
      password: config.db.password,
      ssl: config.db.ssl,
      max: config.db.maxConnections,
      idleTimeoutMillis: config.db.idleTimeoutMillis,
      connectionTimeoutMillis: config.db.connectionTimeoutMillis,
    });

    pool.on('error', (err) => {
      console.error('[SmartSplit Database Pool Error]:', err.message);
    });
  }
  return pool;
}

export function setCustomPool(customPool) {
  pool = customPool;
}

/**
 * Execute a parameterized SQL query
 * @param {string} text - SQL query string with parameter placeholders ($1, $2, etc.)
 * @param {Array} params - Array of parameters
 * @returns {Promise<pg.QueryResult>}
 */
export async function query(text, params = []) {
  const currentPool = getPool();
  const start = Date.now();
  try {
    const res = await currentPool.query(text, params);
    const duration = Date.now() - start;
    if (config.nodeEnv === 'development' && duration > 200) {
      console.warn(`[Slow Query ${duration}ms]: ${text.trim().substring(0, 100)}...`);
    }
    return res;
  } catch (error) {
    console.error(`[DB Query Error]: ${error.message} (Query: ${text.trim().substring(0, 80)}...)`);
    throw error;
  }
}

/**
 * Execute a callback within an isolated PostgreSQL transaction
 * Automatically performs BEGIN, COMMIT, or ROLLBACK upon failure.
 * @param {Function} callback - Function receiving the transactional client
 * @returns {Promise<any>}
 */
export async function withTransaction(callback) {
  const currentPool = getPool();
  const client = await currentPool.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

/**
 * Verifies live PostgreSQL database connection health
 */
export async function testConnection() {
  try {
    const res = await query('SELECT NOW() AS current_time, current_database() AS db_name, version() AS version;');
    return {
      connected: true,
      time: res.rows[0].current_time,
      database: res.rows[0].db_name,
      version: res.rows[0].version
    };
  } catch (err) {
    return {
      connected: false,
      error: err.message
    };
  }
}
