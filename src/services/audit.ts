import { Request } from 'express';
import { AuditLog } from '../models/auditLog';

export const auditLog = (req: Request) => {
  const logEntry = new AuditLog({
    ip: req.ip,
    method: req.method,
    path: req.path,
    userId: req.user?.id || 'anonymous',
    timestamp: new Date()
  });
  logEntry.save();
};