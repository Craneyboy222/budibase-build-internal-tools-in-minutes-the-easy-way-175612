import { Pool } from 'pg';
import { logError } from '../utils/logger';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  public async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      return await client.query(text, params);
    } catch (err) {
      logError('Database query error', err);
      throw err;
    } finally {
      client.release();
    }
  }

  public async closePool(): Promise<void> {
    await this.pool.end();
  }
}

export default new DatabaseService();