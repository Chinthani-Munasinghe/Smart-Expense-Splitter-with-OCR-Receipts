import pg from 'pg';
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();

const { Pool } = pg;

// Parse configuration from environment variables with safe defaults
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'smartsplit',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  max: parseInt(process.env.DB_POOL_MAX || '20', 10),
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
};

// Create the connection pool singleton
export const pool = new Pool(dbConfig);

// Event listener for idle pool errors
pool.on('error', (err) => {
  console.error('[PostgreSQL Pool Error] Unexpected error on idle client:', err.message);
});

/**
 * Execute a parameterized SQL query safely
 * @param {string} text - SQL statement with placeholders ($1, $2, ...)
 * @param {Array} [params=[]] - Array of query parameters
 * @returns {Promise<pg.QueryResult>}
 */
export const query = async (text, params = []) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    if (process.env.NODE_ENV === 'development' && process.env.DEBUG_SQL === 'true') {
      console.log(`[SQL Query] duration: ${duration}ms | rows: ${res.rowCount}`);
    }
    return res;
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('[SQL Error]', {
        message: error.message,
        code: error.code,
        detail: error.detail
      });
    }
    throw error;
  }
};

/**
 * Check if the PostgreSQL database is reachable and active
 * @returns {Promise<{ isConnected: boolean, message: string, timestamp?: string }>}
 */
export const checkDatabaseConnection = async () => {
  try {
    const result = await query('SELECT NOW() as current_time, current_database() as db_name');
    return {
      isConnected: true,
      message: 'Database connected successfully',
      database: result.rows[0].db_name,
      timestamp: result.rows[0].current_time
    };
  } catch (error) {
    return {
      isConnected: false,
      message: `Database connection failed: ${error.message}`,
      code: error.code || 'CONNECTION_ERROR'
    };
  }
};

/**
 * Gracefully close the connection pool when shutting down
 */
export const closePool = async () => {
  try {
    await pool.end();
    console.log('[PostgreSQL] Connection pool has been gracefully drained.');
  } catch (err) {
    console.error('[PostgreSQL] Error closing connection pool:', err.message);
  }
};

export default {
  pool,
  query,
  checkDatabaseConnection,
  closePool
};
