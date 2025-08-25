import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { Role } from '../entities/Role';
import { authenticateJWT } from '../middleware/auth';
import { authorize } from '../middleware/authorize';
import { logger } from '../utils/logger';

const router = express.Router();

// Get all users
router.get('/', authenticateJWT, authorize(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userRepository = getRepository(User);
    const users = await userRepository.find({ relations: ['roles'] });
    res.status(200).json(users);
  } catch (error) {
    logger.error('Error fetching users', { error });
    next(error);
  }
});

// Create a new user
router.post('/',
  authenticateJWT,
  authorize(['admin']),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('roles').isArray(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { email, password, roles } = req.body;
      const userRepository = getRepository(User);
      const roleRepository = getRepository(Role);

      const user = new User();
      user.email = email;
      user.password = password; // Ensure to hash passwords in real implementation
      user.roles = await roleRepository.findByIds(roles);

      await userRepository.save(user);
      res.status(201).json(user);
    } catch (error) {
      logger.error('Error creating user', { error });
      next(error);
    }
  }
);

// Update user roles
router.put('/:id/roles',
  authenticateJWT,
  authorize(['admin']),
  body('roles').isArray(),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { id } = req.params;
      const { roles } = req.body;
      const userRepository = getRepository(User);
      const roleRepository = getRepository(Role);

      const user = await userRepository.findOne(id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      user.roles = await roleRepository.findByIds(roles);
      await userRepository.save(user);

      res.status(200).json(user);
    } catch (error) {
      logger.error('Error updating user roles', { error });
      next(error);
    }
  }
);

// Delete a user
router.delete('/:id', authenticateJWT, authorize(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userRepository = getRepository(User);

    const user = await userRepository.findOne(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await userRepository.remove(user);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting user', { error });
    next(error);
  }
});

export default router;
