import fetchIssues from './service';
import RequestHeaders from '../../../../types';
import { catchAsyncErrors } from '../../../../utils';
import { BadRequest } from '../../../../exceptions';

const handleFetchIssues = catchAsyncErrors(async (req, res) => {
  const { prompt, nextPageToken } = req.query;

  if (!prompt) {
    throw new BadRequest('Prompt is required');
  }

  const requestHeaders: RequestHeaders = {
    accessToken: req.context.accessToken,
    cloudId: req.context.cloudId as string,
  };

  const issues = await fetchIssues(
    prompt as string,
    requestHeaders,
    nextPageToken as string | null,
  );
  res.status(200).json(issues);
});
export default handleFetchIssues;
