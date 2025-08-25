import { createLogger, format, transports } from 'winston';

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'app.log' })
  ]
});

export const logInfo = (message: string, meta = {}) => {
  logger.info(message, meta);
};

export const logError = (message: string, meta = {}) => {
  logger.error(message, meta);
};

export const logDebug = (message: string, meta = {}) => {
  logger.debug(message, meta);
};
