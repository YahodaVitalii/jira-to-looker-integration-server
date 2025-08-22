import axios, { AxiosResponse } from 'axios';
import AIAgent from '../../../../agent/aiagent';
import { AtlassianApiFetch } from '../../../../libs';
import { Issue, JiraResponse } from './types';
import RequestHeaders from '../../../../types';
import REQ_ISSUE_FEAlDS from './constants';
import { ISSUE_FEAlDS } from '../../../../constants';
import { fetchByNextPageToken, filterIssueFields } from '../../../../utils';
import { HttpError } from '../../../../exceptions';

const aiAgent = new AIAgent();

const fetchJiraIssuesPage = async (
  jql: string,
  nextPageToken: string | null,
  requestHeaders: RequestHeaders,
): Promise<JiraResponse> => {
  const response: AxiosResponse<JiraResponse> = await AtlassianApiFetch.post(
    `/ex/jira/${requestHeaders.cloudId}/rest/api/3/search/jql`,
    {
      jql,
      fields: REQ_ISSUE_FEAlDS,
      maxResults: 100,
      nextPageToken,
    },
    {
      headers: {
        Authorization: `Bearer ${requestHeaders.accessToken}`,
        'Content-Type': 'application/json',
      },
    },
  );
  return response.data;
};

const fetchIssuesByPrompt = async (
  prompt: string,
  requestHeaders: RequestHeaders,
  nextPageToken: string | null = null,
) => {
  try {
    const jql: string = await aiAgent.transformToJQL(prompt);
    console.log(jql);
    if (nextPageToken) {
      return await fetchJiraIssuesPage(jql, nextPageToken, requestHeaders);
    }
    const issues = await fetchByNextPageToken(
      // eslint-disable-next-line @typescript-eslint/no-shadow
      ({ nextPageToken }) => fetchJiraIssuesPage(jql, nextPageToken, requestHeaders),
      {},
    );
    return filterIssueFields(issues, ISSUE_FEAlDS) as Issue[];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new HttpError({
        message: 'Failed to fetch Jira issues',
        name: error.name,
        status: error.response?.status || 500,
        data: error.response?.data || error.message,
      });
    }
    throw new HttpError({ message: 'Failed to fetch Jira issues' });
  }
};

export default fetchIssuesByPrompt;
