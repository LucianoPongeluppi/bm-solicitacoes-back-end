import { Request, Response, NextFunction } from 'express';
import { AppError } from '@/shared/error/AppError';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
  }
  if (err instanceof Error) {
    const statusCode = err instanceof Error && 'statusCode' in err
      ? (err as { statusCode: number }).statusCode
      : 500;

    return res.status(statusCode).json({
      status: 'error',
      message: err.message,
    });
  }

  return res.status(500).json({
    message: 'Internal server error',
  });
}
