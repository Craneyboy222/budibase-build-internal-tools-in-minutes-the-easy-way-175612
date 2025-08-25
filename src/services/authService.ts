import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { Role } from '../entities/Role';
import { config } from '../config/config';

// Define TypeScript types
interface AuthService {
  generateToken: (userId: string, roles: string[]) => string;
  verifyToken: (token: string) => Promise<{ userId: string; roles: string[] }>;
  authenticate: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}

// JWT-based authentication service
const authService: AuthService = {
  generateToken: (userId, roles) => {
    const payload = {
      userId,
      roles,
      jti: uuidv4(),
    };
    return jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
  },

  verifyToken: async (token) => {
    try {
      const decoded = jwt.verify(token, config.jwtSecret) as { userId: string; roles: string[] };
      return decoded;
    } catch (error) {
      throw new Error('Invalid token');
    }
  },

  authenticate: async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ error: 'Authorization header is missing' });
      }

      const token = authHeader.split(' ')[1];
      if (!token) {
        return res.status(401).json({ error: 'Token is missing' });
      }

      const decoded = await authService.verifyToken(token);
      const userRepository = getRepository(User);
      const user = await userRepository.findOne({ where: { id: decoded.userId } });

      if (!user) {
        return res.status(401).json({ error: 'User not found' });
      }

      req.user = { id: user.id, roles: decoded.roles };
      next();
    } catch (error) {
      console.error('Authentication error:', error);
      res.status(401).json({ error: 'Unauthorized' });
    }
  }
};

export default authService;