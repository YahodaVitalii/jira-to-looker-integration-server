import AIAgent from '../../agent/aiagent';
import { ISSUE_FEAlDS } from '../../constants';
import { fetchIssues } from '../atlassian/jira/issues';
import { Issue } from '../atlassian/jira/issues/types';
import RequestHeaders from '../../types';

const aiAgent = new AIAgent();
const getNestedValue = <T>(obj: T, path: string): unknown => {
  if (typeof obj !== 'object' || obj === null) {
    return null;
  }

  return path.split('.').reduce<unknown>((current, key) => {
    if (typeof current === 'object' && current !== null && key in current) {
      return (current as Record<string, unknown>)[key];
    }
    return null;
  }, obj);
};

export async function generateHighchartByData(
  highchartGeneratePrompt: string,
  data: Issue[],
): Promise<unknown> {
  try {
    const requiredFields: string[] = await aiAgent.getRequiredFieldsForHighchart(
      highchartGeneratePrompt,
      ISSUE_FEAlDS,
    );

    const filteredData = data.map((issue) => {
      const result: Record<string, unknown> = {};

      requiredFields?.forEach((fieldPath) => {
        result[fieldPath] = getNestedValue(issue, fieldPath);
      });

      return result;
    });

    return await aiAgent.generateHighchartData(
      highchartGeneratePrompt,
      filteredData,
    );
  } catch (error) {
    throw new Error('Failed to generate Highchart data');
  }
}

export async function generateHighchartByPrompt(
  highchartGeneratePrompt: string,
  issueFetchPrompt: string,
  requestHeaders: RequestHeaders,
): Promise<unknown> {
  const issue = await fetchIssues(issueFetchPrompt, requestHeaders);

  const issueData: Issue[] = 'items' in issue ? issue.items : issue;

  return generateHighchartByData(highchartGeneratePrompt, issueData);
}
