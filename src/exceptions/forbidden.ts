import HttpError from './httperror';
import { responseCodes } from '../constants';

class HttpForbidden extends HttpError {
  constructor(data?: unknown, message = 'Forbidden') {
    super({
      message,
      name: 'HttpForbidden',
      status: responseCodes.FORBIDDEN,
      data,
    });
  }
}
export default HttpForbidden;
