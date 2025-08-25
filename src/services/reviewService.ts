import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class ReviewService {
  async createReview(reviewData: any): Promise<any> {
    try {
      const { rows } = await pool.query('INSERT INTO Reviews(productId, userId, rating, comment) VALUES($1, $2, $3, $4) RETURNING *', [reviewData.productId, reviewData.userId, reviewData.rating, reviewData.comment]);
      return rows[0];
    } catch (error) {
      Logger.error('Error creating review:', error);
      throw new Error('Error creating review');
    }
  }

  async getReviewsByProductId(productId: string): Promise<any[]> {
    try {
      const { rows } = await pool.query('SELECT * FROM Reviews WHERE productId = $1', [productId]);
      return rows;
    } catch (error) {
      Logger.error('Error retrieving reviews:', error);
      throw new Error('Error retrieving reviews');
    }
  }
}