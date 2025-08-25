import { schedule } from 'node-cron';
import { logger } from '../utils/logger';
import { Backup } from '../utils/backup';

// Schedule daily backups
schedule('0 0 * * *', async () => {
  try {
    await Backup.createBackup();
    logger.info('Backup created successfully');
  } catch (error) {
    logger.error('Error creating backup', { error });
  }
});