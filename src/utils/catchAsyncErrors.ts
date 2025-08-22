import { NextFunction, Request, Response } from 'express';

const catchAsyncErrors = (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction) => {
  fn(req, res, next).catch(next);
};

export default catchAsyncErrors;
