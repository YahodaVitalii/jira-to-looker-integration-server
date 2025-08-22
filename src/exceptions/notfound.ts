import HttpError from './httperror';
import { responseCodes } from '../constants';

class HttpNotFound extends HttpError {
  constructor(data?: unknown, message = 'Not Found') {
    super({
      message,
      name: 'HttpNotFound',
      status: responseCodes.NOT_FOUND,
      data,
    });
  }
}
export default HttpNotFound;
