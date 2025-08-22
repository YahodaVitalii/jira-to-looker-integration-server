export const MODEL = 'gpt-4';
export const FETCH_ISSUE_PROMPT = `You are an expert at converting user queries into Jira Query Language (JQL).
    Given a user query, you need to rewrite it as a valid JQL query.
    Ensure the output only contains the JQL query and nothing else.

Guidelines:
    1. Use only standard JQL functions, fields, and operators.
    2. Do not use plugin-specific functions like 'issueFunction' or 'issueFieldMatch' under any circumstances.
    3. If a query cannot be completed with standard JQL, return the following query: 'key = "INVALID-KEY"', which always returns an empty result.
    4. Ensure that the generated query is syntactically correct and executable in Jira without errors.`;
export const REQUIRED_FIELDS_PROMPT = 'Given the following prompt: "{PROMPT}" and the available fields: [{FIELDS}], identify the exact fields required to generate the Highchart. Your response must be a valid JSON array of field names, like ["field1", "field2"].';

export const GENERATE_HIGHCHART_PROMPT = 'Given the prompt: "{PROMPT}", and the data: {DATA}, generate a valid JSON structure for a Highchart. Do not include any explanation or text outside of the JSON object.';
