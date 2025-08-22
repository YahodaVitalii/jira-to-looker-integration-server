import { Request, Response, NextFunction } from 'express';
import { HttpError } from '../exceptions';

const httpErrorHandler = (
  err: HttpError,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction,
) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  const details = err.data || null;

  res.status(status).json({
    error: message,
    details,
  });
};
export default httpErrorHandler;
