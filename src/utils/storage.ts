import { S3 } from 'aws-sdk';

const s3 = new S3();

export function uploadFile(bucketName: string, key: string, body: Buffer): Promise<void> {
  return s3.putObject({ Bucket: bucketName, Key: key, Body: body }).promise()
    .then(() => {
      console.log(`File uploaded to ${bucketName}/${key}`);
    })
    .catch(error => {
      console.error(`Error uploading file to ${bucketName}/${key}`, error);
      throw error;
    });
}

export function downloadFile(bucketName: string, key: string): Promise<Buffer> {
  return s3.getObject({ Bucket: bucketName, Key: key }).promise()
    .then(data => {
      console.log(`File downloaded from ${bucketName}/${key}`);
      return data.Body as Buffer;
    })
    .catch(error => {
      console.error(`Error downloading file from ${bucketName}/${key}`, error);
      throw error;
    });
}