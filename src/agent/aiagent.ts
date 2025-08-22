import { ChatOpenAI } from '@langchain/openai';
import { HumanMessage } from '@langchain/core/messages';
import {
  MODEL,
  FETCH_ISSUE_PROMPT,
  REQUIRED_FIELDS_PROMPT,
  GENERATE_HIGHCHART_PROMPT,
} from '../constants';
import { HttpError } from '../exceptions';

class AIAgent {
  private model: ChatOpenAI;

  constructor() {
    this.model = new ChatOpenAI({
      modelName: MODEL,
      temperature: 0,
    });
  }

  private static buildThreadedPrompt(
    prompt: string,
    threadId?: string,
  ): string {
    return threadId ? `[Thread ID: ${threadId}] ${prompt}` : prompt;
  }

  private async invokeAI(messages: HumanMessage[]): Promise<string> {
    try {
      const result = await this.model.invoke(messages);
      if (typeof result.content === 'string') {
        return result.content.trim();
      }
      throw new HttpError({
        message: 'Invalid response type: Expected string',
      });
    } catch (error) {
      throw new HttpError({ message: 'AI invocation failed' });
    }
  }

  private static parseJSONResponse<T>(response: string): T {
    try {
      return JSON.parse(response) as T;
    } catch (error) {
      throw new HttpError({ message: 'Invalid JSON format received from AI' });
    }
  }

  async transformToJQL(userQuery: string, threadId?: string): Promise<string> {
    const promptMessage = AIAgent.buildThreadedPrompt(
      FETCH_ISSUE_PROMPT,
      threadId,
    );
    const userMessage = AIAgent.buildThreadedPrompt(userQuery, threadId);
    return this.invokeAI([
      new HumanMessage(promptMessage),
      new HumanMessage(userMessage),
    ]);
  }

  async getRequiredFieldsForHighchart(
    prompt: string,
    availableFields: string[],
    threadId?: string,
  ): Promise<string[]> {
    const promptMessage = AIAgent.buildThreadedPrompt(
      REQUIRED_FIELDS_PROMPT.replace('{PROMPT}', prompt).replace(
        '{FIELDS}',
        availableFields.join(', '),
      ),
      threadId,
    );
    const response = await this.invokeAI([new HumanMessage(promptMessage)]);
    console.log(response);
    return AIAgent.parseJSONResponse(response);
  }

  async generateHighchartData(
    prompt: string,
    fieldData: Record<string, unknown>[],
    threadId?: string,
  ): Promise<Record<string, unknown>> {
    const promptMessage = AIAgent.buildThreadedPrompt(
      GENERATE_HIGHCHART_PROMPT.replace('{PROMPT}', prompt).replace(
        '{DATA}',
        JSON.stringify(fieldData),
      ),
      threadId,
    );
    const response = await this.invokeAI([new HumanMessage(promptMessage)]);
    console.log(response);
    return AIAgent.parseJSONResponse(response);
  }
}
export default AIAgent;
