import { Pool } from 'pg';
import { Product } from '../models/Product';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<Product> {
  constructor(pool: Pool) {
    super(pool, 'products');
  }

  async findByName(name: string): Promise<Product | null> {
    try {
      const result = await this.pool.query<Product>(`SELECT * FROM products WHERE name = $1`, [name]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
      return null;
    }
  }
}