/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: hourly, daily, weekly
  retentionPeriod: 30, // Days to retain backups
  storageLocation: 's3://enterprise-app-backups/',
  encryption: true,
  maxRetries: 3,
  notificationEmail: 'admin@enterpriseapp.com'
};