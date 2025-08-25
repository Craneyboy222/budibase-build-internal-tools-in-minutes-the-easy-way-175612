import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { logger } from '../utils/logger';

export class UserController {
  static async getUsers(req: Request, res: Response) {
    try {
      const userRepository = getRepository(User);
      const users = await userRepository.find();
      res.status(200).json(users);
    } catch (error) {
      logger.error('Error fetching users', error);
      res.status(500).json({ message: 'Error fetching users' });
    }
  }

  static async createUser(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const userRepository = getRepository(User);
      const newUser = userRepository.create(req.body);
      await userRepository.save(newUser);
      res.status(201).json(newUser);
    } catch (error) {
      logger.error('Error creating user', error);
      res.status(500).json({ message: 'Error creating user' });
    }
  }
}