import getJiraResources from './service';
import { AtlassianApiFetch } from '../../../../libs';
import { HttpError } from '../../../../exceptions';

jest.mock('../../../../libs', () => ({
  AtlassianApiFetch: {
    get: jest.fn(),
  },
}));

describe('getJiraResources', () => {
  const mockAccessToken = 'fakeAccessToken';

  it('should return a list of Jira resources when the API call is successful', async () => {
    const mockResponse = {
      data: [
        { id: 'cloud-id-1', url: 'https://example1.atlassian.net' },
        { id: 'cloud-id-2', url: 'https://example2.atlassian.net' },
      ],
    };

    (AtlassianApiFetch.get as jest.Mock).mockResolvedValue(mockResponse);

    const result = await getJiraResources(mockAccessToken);

    expect(AtlassianApiFetch.get).toHaveBeenCalledWith(
      '/oauth/token/accessible-resources',
      {
        headers: {
          Authorization: `Bearer ${mockAccessToken}`,
        },
      },
    );

    expect(result).toEqual([
      { cloudid: 'cloud-id-1', domain: 'https://example1.atlassian.net' },
      { cloudid: 'cloud-id-2', domain: 'https://example2.atlassian.net' },
    ]);
  });

  it('should throw HttpError when the API call fails with a server error', async () => {
    const mockError = {
      response: { status: 500, data: 'Server Error' },
    };

    (AtlassianApiFetch.get as jest.Mock).mockRejectedValue(mockError);

    await expect(getJiraResources(mockAccessToken)).rejects.toThrow(HttpError);
    await expect(getJiraResources(mockAccessToken)).rejects.toThrow(
      'Failed to fetch Jira resources',
    );
  });

  it('should throw HttpError when the API call fails without a response', async () => {
    const mockError = new Error('Network Error');

    (AtlassianApiFetch.get as jest.Mock).mockRejectedValue(mockError);

    await expect(getJiraResources(mockAccessToken)).rejects.toThrow(HttpError);
    await expect(getJiraResources(mockAccessToken)).rejects.toThrow(
      'Failed to fetch Jira resources',
    );
  });
});
