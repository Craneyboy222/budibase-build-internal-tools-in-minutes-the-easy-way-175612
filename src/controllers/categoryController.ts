import { Request, Response } from 'express';

export class CategoryController {
  static async getCategories(req: Request, res: Response) {
    try {
      // Logic for fetching categories
      res.status(200).json({ message: 'Categories fetched successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching categories' });
    }
  }

  static async createCategory(req: Request, res: Response) {
    try {
      // Logic for creating a category
      res.status(201).json({ message: 'Category created successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error creating category' });
    }
  }
}