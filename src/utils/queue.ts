import { Queue } from 'bull';

const jobQueue = new Queue('jobQueue');

export function addJobToQueue(jobName: string, data: object): void {
  jobQueue.add(jobName, data).then(() => {
    console.log(`Job added to queue: ${jobName}`);
  }).catch(error => {
    console.error(`Error adding job to queue: ${jobName}`, error);
  });
}

export function processQueue(jobName: string, processFunction: Function): void {
  jobQueue.process(jobName, (job, done) => {
    try {
      processFunction(job.data);
      done();
      console.log(`Job processed: ${jobName}`);
    } catch (error) {
      console.error(`Error processing job: ${jobName}`, error);
      done(error);
    }
  });
}