import { Pool } from 'pg';
import { Notification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<Notification> {
  constructor(pool: Pool) {
    super(pool, 'notifications');
  }

  async findByUserId(userId: string): Promise<Notification[]> {
    try {
      const result = await this.pool.query<Notification>(`SELECT * FROM notifications WHERE user_id = $1`, [userId]);
      return result.rows;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }
}