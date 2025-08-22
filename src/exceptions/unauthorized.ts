import HttpError from './httperror';
import { responseCodes } from '../constants';

class HttpUnauthorized extends HttpError {
  constructor(data?: unknown, message = 'Unauthorized') {
    super({
      message,
      name: 'HttpUnauthorized',
      status: responseCodes.UNAUTHORIZED,
      data,
    });
  }
}

export default HttpUnauthorized;
