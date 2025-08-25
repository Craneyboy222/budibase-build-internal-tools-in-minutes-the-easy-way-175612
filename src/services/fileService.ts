import AWS from 'aws-sdk';
import { logger } from '../utils/logger';

const s3 = new AWS.S3();

export const fileService = {
  async uploadFile(fileBuffer: Buffer, fileName: string, bucketName: string) {
    try {
      const params = {
        Bucket: bucketName,
        Key: fileName,
        Body: fileBuffer
      };
      const data = await s3.upload(params).promise();
      logger.info('File uploaded successfully', { fileName });
      return data.Location;
    } catch (error) {
      logger.error('Error uploading file', { error });
      throw error;
    }
  }
};