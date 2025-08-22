import { catchAsyncErrors } from '../utils';
import { Forbidden, Unauthorized } from '../exceptions';

export const validateAccessToken = catchAsyncErrors(async (req, res, next) => {
  if (!req.context.tokenScopes.includes('read:jira-work')) {
    throw new Forbidden('Insufficient token scope: read:jira-work is required');
  }
  const currentTimeInSeconds = Math.floor(Date.now() / 1000);
  if (req.context.tokenExp < currentTimeInSeconds) {
    throw new Unauthorized('Token has expired');
  }
  next();
});

export default validateAccessToken;
