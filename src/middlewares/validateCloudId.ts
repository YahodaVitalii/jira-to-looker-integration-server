import { catchAsyncErrors } from '../utils';
import { BadRequest } from '../exceptions';

const validateCloudId = catchAsyncErrors(async (req, res, next) => {
  const cloudId = req.headers['cloud-id'];
  if (!cloudId) {
    throw new BadRequest('Cloud ID is required');
  }
  req.context.cloudId = cloudId as string;
  next();
});
export default validateCloudId;
