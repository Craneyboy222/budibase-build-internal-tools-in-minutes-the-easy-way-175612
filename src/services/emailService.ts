import nodemailer from 'nodemailer';
import { Logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  secure: false, 
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string): Promise<void> {
    try {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject,
        text
      });
    } catch (error) {
      Logger.error('Error sending email:', error);
      throw new Error('Error sending email');
    }
  }
}