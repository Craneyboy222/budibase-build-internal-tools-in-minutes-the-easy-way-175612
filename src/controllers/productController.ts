import { Request, Response } from 'express';

export class ProductController {
  static async getProducts(req: Request, res: Response) {
    try {
      // Logic for fetching products
      res.status(200).json({ message: 'Products fetched successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching products' });
    }
  }

  static async createProduct(req: Request, res: Response) {
    try {
      // Logic for creating a product
      res.status(201).json({ message: 'Product created successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error creating product' });
    }
  }
}