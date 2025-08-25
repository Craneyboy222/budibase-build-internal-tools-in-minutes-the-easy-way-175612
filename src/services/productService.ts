import { Request, Response, NextFunction } from 'express';
import { Application, Component, Template, User } from '../models';
import { validationResult } from 'express-validator';
import { logError } from '../utils/logger';
import { authenticateUser, authorizeRoles } from '../middleware/auth';
import { ApplicationError } from '../utils/errors';

export class ProductService {
  /**
   * Get a list of applications
   * @param req Express request
   * @param res Express response
   * @param next Express next function
   */
  public static async getApplications(req: Request, res: Response, next: NextFunction) {
    try {
      const applications = await Application.findAll();
      res.status(200).json(applications);
    } catch (error) {
      logError(error);
      next(new ApplicationError('Failed to retrieve applications', 500));
    }
  }

  /**
   * Create a new application
   * @param req Express request
   * @param res Express response
   * @param next Express next function
   */
  public static async createApplication(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, components, templates } = req.body;
      const application = await Application.create({ name });
      // Assuming components and templates are arrays of ids
      if (components) {
        await application.addComponents(components);
      }
      if (templates) {
        await application.addTemplates(templates);
      }
      res.status(201).json(application);
    } catch (error) {
      logError(error);
      next(new ApplicationError('Failed to create application', 500));
    }
  }

  /**
   * Middleware to ensure request is authenticated and user has proper authorization
   * @param roles Roles allowed to access the route
   */
  public static authenticateAndAuthorize(roles: string[]) {
    return [
      authenticateUser,
      authorizeRoles(roles)
    ];
  }
}

// Example usage in an Express route
// app.get('/api/applications', ProductService.authenticateAndAuthorize(['admin']), ProductService.getApplications);
// app.post('/api/applications', ProductService.authenticateAndAuthorize(['admin']), ProductService.createApplication);