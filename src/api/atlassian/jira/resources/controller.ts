import getJiraResources from './service';
import { catchAsyncErrors } from '../../../../utils';

const fetchJiraResources = catchAsyncErrors(async (req, res) => {
  const accessToken = req.headers.authorization?.split(' ')[1];

  const resources = await getJiraResources(accessToken as string);
  res.json(resources);
});
export default fetchJiraResources;
