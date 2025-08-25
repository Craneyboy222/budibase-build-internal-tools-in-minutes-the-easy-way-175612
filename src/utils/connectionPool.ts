import { Pool } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 0,
});

pool.on('error', (err) => {
  Logger.error('Unexpected error on idle client', err);
  process.exit(-1);
});

export function getPool(): Pool {
  return pool;
}

export async function closePool(): Promise<void> {
  await pool.end();
  Logger.info('Database pool has been closed');
}