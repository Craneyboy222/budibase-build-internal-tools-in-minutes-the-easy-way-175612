import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class CategoryService {
  async createCategory(categoryData: any): Promise<any> {
    try {
      const { rows } = await pool.query('INSERT INTO Categories(name, description) VALUES($1, $2) RETURNING *', [categoryData.name, categoryData.description]);
      return rows[0];
    } catch (error) {
      Logger.error('Error creating category:', error);
      throw new Error('Error creating category');
    }
  }

  async getCategoryById(categoryId: string): Promise<any> {
    try {
      const { rows } = await pool.query('SELECT * FROM Categories WHERE id = $1', [categoryId]);
      return rows[0];
    } catch (error) {
      Logger.error('Error retrieving category:', error);
      throw new Error('Error retrieving category');
    }
  }
}