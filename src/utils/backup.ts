import * as fs from 'fs';
import { exec } from 'child_process';

export const backupDatabase = (backupFilePath: string) => {
  const command = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f ${backupFilePath}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Backup error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Backup stderr: ${stderr}`);
      return;
    }
    console.log(`Backup stdout: ${stdout}`);
  });
};

export const restoreDatabase = (backupFilePath: string) => {
  const command = `pg_restore -d ${process.env.DATABASE_URL} ${backupFilePath}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Restore error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Restore stderr: ${stderr}`);
      return;
    }
    console.log(`Restore stdout: ${stdout}`);
  });
};