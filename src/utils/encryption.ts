import crypto from 'crypto';

export const encrypt = (text: string): string => {
  const cipher = crypto.createCipher('aes-256-ctr', process.env.ENCRYPTION_KEY as string);
  let crypted = cipher.update(text, 'utf8', 'hex');
  crypted += cipher.final('hex');
  return crypted;
};

export const decrypt = (text: string): string => {
  const decipher = crypto.createDecipher('aes-256-ctr', process.env.ENCRYPTION_KEY as string);
  let dec = decipher.update(text, 'hex', 'utf8');
  dec += decipher.final('utf8');
  return dec;
};