import { Pool } from 'pg';
import { Category } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Category> {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  async findByName(name: string): Promise<Category | null> {
    try {
      const result = await this.pool.query<Category>(`SELECT * FROM categories WHERE name = $1`, [name]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
      return null;
    }
  }
}