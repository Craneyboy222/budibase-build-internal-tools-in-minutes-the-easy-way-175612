import { Pool } from 'pg';

export const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const optimizeQueries = async (query: string, params: any[]) => {
  const client = await pool.connect();
  try {
    const start = Date.now();
    const res = await client.query(query, params);
    const duration = Date.now() - start;
    console.log('Executed query', { query, duration, rows: res.rowCount });
    return res;
  } finally {
    client.release();
  }
};