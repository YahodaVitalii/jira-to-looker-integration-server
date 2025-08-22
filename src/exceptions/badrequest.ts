import HttpError from './httperror';
import { responseCodes } from '../constants';

class HttpBadRequest extends HttpError {
  constructor(data?: unknown, message = 'Bad Request') {
    super({
      message,
      name: 'HttpBadRequest',
      status: responseCodes.BAD_REQUEST,
      data,
    });
  }
}
export default HttpBadRequest;
