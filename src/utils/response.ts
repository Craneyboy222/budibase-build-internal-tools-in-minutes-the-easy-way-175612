import { Response } from 'express';

export const successResponse = (res: Response, data: any, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    status: 'success',
    message,
    data
  });
};

export const errorResponse = (res: Response, message = 'Error', statusCode = 500, errors = []) => {
  res.status(statusCode).json({
    status: 'error',
    message,
    errors
  });
};
