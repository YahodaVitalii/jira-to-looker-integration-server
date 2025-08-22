import fetchIssuesByPrompt from './service';
import { AtlassianApiFetch } from '../../../../libs';
import { HttpError } from '../../../../exceptions';

jest.mock('../../../../libs', () => ({
  AtlassianApiFetch: {
    post: jest.fn(),
  },
}));

jest.mock('../../../../agent/aiagent', () => jest.fn().mockImplementation(() => ({
  transformToJQL: jest.fn().mockResolvedValue('mocked-jql-query'),
})));

describe('fetchIssuesByPrompt', () => {
  const requestHeaders = {
    accessToken: 'fakeAccessToken',
    cloudId: 'fakeCloudId',
  };

  it('should throw HttpError when API call fails', async () => {
    (AtlassianApiFetch.post as jest.Mock).mockRejectedValue({
      response: { status: 500, data: 'Server Error' },
    });

    await expect(fetchIssuesByPrompt('prompt', requestHeaders)).rejects.toThrow(
      HttpError,
    );
  });

  it('should return filtered issues when API call succeeds', async () => {
    const mockResponse = { issues: [] };
    (AtlassianApiFetch.post as jest.Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await fetchIssuesByPrompt('prompt', requestHeaders);

    expect(result).toEqual([]);
  });
});
