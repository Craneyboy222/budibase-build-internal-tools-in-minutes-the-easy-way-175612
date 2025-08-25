import { Pool } from 'pg';
import { Order } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<Order> {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  async findByUserId(userId: string): Promise<Order[]> {
    try {
      const result = await this.pool.query<Order>(`SELECT * FROM orders WHERE user_id = $1`, [userId]);
      return result.rows;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }
}