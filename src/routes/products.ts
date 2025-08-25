import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { ProductController } from '../controllers/ProductController';
import { logger } from '../utils/logger';

const router = express.Router();
const productController = new ProductController();

// Middleware for error handling
const errorHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Request validation middleware
const validateProduct = [
  body('name').isString().withMessage('Name must be a string'),
  body('description').optional().isString().withMessage('Description must be a string'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      logger.error('Validation errors: ', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// GET /api/products - List all products
router.get('/', authenticate, authorize(['admin', 'manager']), errorHandler(async (req: Request, res: Response) => {
  const products = await productController.getAllProducts();
  res.json(products);
}));

// POST /api/products - Create a new product
router.post('/', authenticate, authorize(['admin']), validateProduct, errorHandler(async (req: Request, res: Response) => {
  const productData = req.body;
  const newProduct = await productController.createProduct(productData);
  res.status(201).json(newProduct);
}));

// GET /api/products/:id - Get a product by ID
router.get('/:id', authenticate, authorize(['admin', 'manager']), errorHandler(async (req: Request, res: Response) => {
  const productId = req.params.id;
  const product = await productController.getProductById(productId);
  if (!product) {
    logger.warn(`Product not found: ${productId}`);
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
}));

// PUT /api/products/:id - Update a product by ID
router.put('/:id', authenticate, authorize(['admin']), validateProduct, errorHandler(async (req: Request, res: Response) => {
  const productId = req.params.id;
  const productData = req.body;
  const updatedProduct = await productController.updateProduct(productId, productData);
  if (!updatedProduct) {
    logger.warn(`Failed to update product: ${productId}`);
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(updatedProduct);
}));

// DELETE /api/products/:id - Delete a product by ID
router.delete('/:id', authenticate, authorize(['admin']), errorHandler(async (req: Request, res: Response) => {
  const productId = req.params.id;
  const result = await productController.deleteProduct(productId);
  if (!result) {
    logger.warn(`Failed to delete product: ${productId}`);
    return res.status(404).json({ message: 'Product not found' });
  }
  res.status(204).send();
}));

export default router;
