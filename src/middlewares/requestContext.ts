import jwt from 'jsonwebtoken';
import { catchAsyncErrors } from '../utils';
import { Unauthorized, BadRequest } from '../exceptions';

const setRequestContext = catchAsyncErrors(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const accessToken = authHeader?.split(' ')[1];

  if (!accessToken) {
    throw new Unauthorized('Authorization token is required');
  }

  const decoded = jwt.decode(accessToken, { json: true });

  if (!decoded || typeof decoded === 'string') {
    throw new BadRequest('Invalid JWT payload');
  }
  const { scope, exp } = decoded;
  const scopes: string[] = scope?.split(' ');
  if (!scope || !exp) {
    throw new BadRequest('Missing required fields in JWT payload');
  }

  req.context = {
    accessToken,
    tokenScopes: scopes,
    tokenExp: exp,
  };

  next();
});
export default setRequestContext;
