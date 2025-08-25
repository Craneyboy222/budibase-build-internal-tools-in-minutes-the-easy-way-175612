import { Router, Request, Response, NextFunction } from 'express';
import { checkAdminAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { adminSchema } from '../validation/schemas';
import { getApplications, createApplication } from '../controllers/applicationController';
import { getUsers, createUser } from '../controllers/userController';
import { getRoles, createRole } from '../controllers/roleController';
import { getWorkflows, createWorkflow } from '../controllers/workflowController';
import { getIntegrations, createIntegration } from '../controllers/integrationController';

const adminRouter = Router();

// Middleware for admin authentication and authorization
adminRouter.use(checkAdminAuth);

// Error handling middleware
const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Application routes
adminRouter.get('/applications', validate(adminSchema), asyncHandler(getApplications));
adminRouter.post('/applications', validate(adminSchema), asyncHandler(createApplication));

// User routes
adminRouter.get('/users', validate(adminSchema), asyncHandler(getUsers));
adminRouter.post('/users', validate(adminSchema), asyncHandler(createUser));

// Role routes
adminRouter.get('/roles', validate(adminSchema), asyncHandler(getRoles));
adminRouter.post('/roles', validate(adminSchema), asyncHandler(createRole));

// Workflow routes
adminRouter.get('/workflows', validate(adminSchema), asyncHandler(getWorkflows));
adminRouter.post('/workflows', validate(adminSchema), asyncHandler(createWorkflow));

// Integration routes
adminRouter.get('/integrations', validate(adminSchema), asyncHandler(getIntegrations));
adminRouter.post('/integrations', validate(adminSchema), asyncHandler(createIntegration));

// Global error handler
adminRouter.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

export default adminRouter;
