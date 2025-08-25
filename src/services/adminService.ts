import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { Role } from '../entities/Role';
import { logger } from '../utils/logger';

export const adminService = {
  async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await getRepository(User).find({ relations: ['roles'] });
      res.json(users);
    } catch (error) {
      logger.error('Error fetching users', { error });
      next(error);
    }
  },
  async assignRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, roleId } = req.body;
      const userRepo = getRepository(User);
      const roleRepo = getRepository(Role);
      const user = await userRepo.findOne(userId);
      const role = await roleRepo.findOne(roleId);

      if (!user || !role) {
        return res.status(404).json({ message: 'User or Role not found' });
      }

      user.roles.push(role);
      await userRepo.save(user);

      res.status(200).json({ message: 'Role assigned successfully' });
    } catch (error) {
      logger.error('Error assigning role', { error });
      next(error);
    }
  }
};