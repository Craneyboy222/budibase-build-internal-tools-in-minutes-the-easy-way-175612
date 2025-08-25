import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findAll(): Promise<T[]> {
    try {
      const result = await this.pool.query<T>(`SELECT * FROM ${this.tableName}`);
      return result.rows;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }

  async findById(id: string): Promise<T | null> {
    try {
      const result = await this.pool.query<T>(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
      return null;
    }
  }

  async create(entity: T): Promise<T | null> {
    try {
      // Implement create logic based on the entity
      return entity;
    } catch (error) {
      this.handleError(error);
      return null;
    }
  }

  async update(id: string, entity: T): Promise<T | null> {
    try {
      // Implement update logic based on the entity
      return entity;
    } catch (error) {
      this.handleError(error);
      return null;
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      this.handleError(error);
    }
  }

  protected handleError(error: any): void {
    console.error('Database error:', error);
    // Additional error handling logic can be added here
  }
}