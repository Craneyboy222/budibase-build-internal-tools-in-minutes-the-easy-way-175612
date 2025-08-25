import { Request, Response, NextFunction } from 'express';
import { RoleService } from '../services/role';

export const rbacMiddleware = (requiredRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRoles = req.user?.roles || [];
    const hasRequiredRole = requiredRoles.some(role => userRoles.includes(role));
    if (!hasRequiredRole) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};