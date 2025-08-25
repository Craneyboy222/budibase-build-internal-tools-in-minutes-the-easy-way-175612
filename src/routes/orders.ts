import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateJWT, authorizeRole } from '../middleware/auth';
import { OrderService } from '../services/orderService';
import { Logger } from '../utils/logger';
import { Order } from '../models/order';

const router = express.Router();

// Initialize order service and logger
const orderService = new OrderService();
const logger = new Logger();

// GET /api/orders - Retrieve all orders
router.get('/', authenticateJWT, authorizeRole(['admin', 'manager']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await orderService.getAllOrders();
    res.json(orders);
  } catch (error) {
    logger.error('Error fetching orders:', error);
    next(error);
  }
});

// POST /api/orders - Create a new order
router.post('/', [
  authenticateJWT,
  authorizeRole(['admin', 'manager', 'user']),
  check('productId').isUUID().withMessage('Product ID must be a valid UUID'),
  check('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const orderData: Order = req.body;
    const newOrder = await orderService.createOrder(orderData);
    res.status(201).json(newOrder);
  } catch (error) {
    logger.error('Error creating order:', error);
    next(error);
  }
});

// GET /api/orders/:id - Retrieve a specific order by ID
router.get('/:id', authenticateJWT, authorizeRole(['admin', 'manager', 'user']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = req.params.id;
    const order = await orderService.getOrderById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    logger.error('Error fetching order:', error);
    next(error);
  }
});

// PUT /api/orders/:id - Update an existing order
router.put('/:id', [
  authenticateJWT,
  authorizeRole(['admin', 'manager']),
  check('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const orderId = req.params.id;
    const orderData: Partial<Order> = req.body;
    const updatedOrder = await orderService.updateOrder(orderId, orderData);
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    logger.error('Error updating order:', error);
    next(error);
  }
});

// DELETE /api/orders/:id - Delete an order
router.delete('/:id', authenticateJWT, authorizeRole(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = req.params.id;
    const success = await orderService.deleteOrder(orderId);
    if (!success) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting order:', error);
    next(error);
  }
});

export default router;
