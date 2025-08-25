import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async findByAction(action: string): Promise<AuditLog[]> {
    try {
      const result = await this.pool.query<AuditLog>(`SELECT * FROM audit_logs WHERE action = $1`, [action]);
      return result.rows;
    } catch (error) {
      this.handleError(error);
      return [];
    }
  }
}