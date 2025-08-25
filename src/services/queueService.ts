import Queue from 'bull';
import { logger } from '../utils/logger';

const jobQueue = new Queue('jobQueue');

jobQueue.process(async (job, done) => {
  try {
    // Process job
    logger.info('Processing job', { jobId: job.id });
    done();
  } catch (error) {
    logger.error('Error processing job', { error });
    done(error);
  }
});

export const queueService = {
  async addJob(data: any) {
    try {
      await jobQueue.add(data);
      logger.info('Job added to queue', { data });
    } catch (error) {
      logger.error('Error adding job to queue', { error });
      throw error;
    }
  }
};