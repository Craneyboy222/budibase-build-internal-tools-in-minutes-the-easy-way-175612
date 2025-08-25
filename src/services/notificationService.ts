import { Server } from 'socket.io';
import { Logger } from '../utils/logger';

const io = new Server();

export class NotificationService {
  sendNotification(userId: string, message: string): void {
    try {
      io.to(userId).emit('notification', message);
    } catch (error) {
      Logger.error('Error sending notification:', error);
      throw new Error('Error sending notification');
    }
  }

  setupRealTimeNotifications(): void {
    io.on('connection', (socket) => {
      Logger.info('New client connected:', socket.id);

      socket.on('disconnect', () => {
        Logger.info('Client disconnected:', socket.id);
      });
    });
  }
}