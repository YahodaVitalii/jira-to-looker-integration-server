import axios from 'axios';
import { JiraResource } from './types';
import { AtlassianApiFetch } from '../../../../libs';
import { HttpError } from '../../../../exceptions';

const getJiraResources = async (
  accessToken: string,
): Promise<JiraResource[]> => {
  try {
    const response = await AtlassianApiFetch.get(
      '/oauth/token/accessible-resources',
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    return response.data.map((item: { id: string; url: string }) => ({
      cloudid: item.id,
      domain: item.url,
    }));
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new HttpError({
        message: 'Failed to fetch Jira resources',
        name: error.name,
        status: error.response?.status || 500,
        data: error.response?.data || error.message,
      });
    }
  }
  throw new HttpError({ message: 'Failed to fetch Jira resources' });
};
export default getJiraResources;
