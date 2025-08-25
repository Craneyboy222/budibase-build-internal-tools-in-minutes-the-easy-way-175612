export const securityConfig = {
  jwtSecret: process.env.JWT_SECRET || 'defaultSecret',
  encryptionKey: process.env.ENCRYPTION_KEY || 'defaultEncryptionKey'
};