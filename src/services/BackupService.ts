import { exec } from 'child_process';

class BackupService {
  public async createBackup(): Promise<void> {
    const command = `pg_dump ${process.env.DATABASE_URL} -Fc -f backup.dump`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Error creating backup', stderr);
        throw error;
      }
      console.log('Backup created successfully', stdout);
    });
  }
}

export default new BackupService();