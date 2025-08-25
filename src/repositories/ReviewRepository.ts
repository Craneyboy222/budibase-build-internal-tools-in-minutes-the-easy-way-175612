import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  async findByProductId(productId: string): Promise<Review[]> {
    try {
      const result = await this.pool.query<Review>(`SELECT * FROM reviews WHERE product_id = $1`, [productId]);
      return result.rows;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }
}