import { Request, Response } from 'express';

export class AdminController {
  static async getAdminDashboard(req: Request, res: Response) {
    try {
      // Logic for admin dashboard
      res.status(200).json({ message: 'Admin dashboard data' });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching admin dashboard data' });
    }
  }
}