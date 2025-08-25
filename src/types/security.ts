export interface AuditLog {
  ip: string;
  method: string;
  path: string;
  userId: string;
  timestamp: Date;
}