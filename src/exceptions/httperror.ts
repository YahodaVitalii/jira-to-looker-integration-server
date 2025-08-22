class HttpError extends Error {
  name: string;

  status: number;

  data: unknown;

  constructor({
    message,
    name = 'Internal Server Error',
    status = 500,
    data = null,
  }: {
    message: string;
    name?: string;
    status?: number;
    data?: unknown;
  }) {
    super(message);
    this.name = name;
    this.status = status;
    this.data = data;
    Error.captureStackTrace(this, HttpError);
  }
}

export default HttpError;
