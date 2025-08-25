import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<User> {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const result = await this.pool.query<User>(`SELECT * FROM users WHERE email = $1`, [email]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
      return null;
    }
  }

  async assignRole(userId: string, roleId: string): Promise<void> {
    try {
      await this.pool.query(`INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2) ON CONFLICT (user_id, role_id) DO NOTHING`, [userId, roleId]);
    } catch (error) {
      this.handleError(error);
    }
  }
}