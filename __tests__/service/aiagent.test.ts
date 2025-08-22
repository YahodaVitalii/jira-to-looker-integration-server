import { ChatOpenAI } from '@langchain/openai';
import { HumanMessage } from '@langchain/core/messages';
import AIAgent from '../../src/agent/aiagent';
import {
  FETCH_ISSUE_PROMPT,
  GENERATE_HIGHCHART_PROMPT,
  REQUIRED_FIELDS_PROMPT,
} from '../../src/constants';

jest.mock('@langchain/openai');

describe('aIAgent', () => {
  let aiAgent: AIAgent;
  let mockModel: jest.Mocked<ChatOpenAI>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockModel = new ChatOpenAI({
      modelName: 'mock-model',
      temperature: 0,
    }) as jest.Mocked<ChatOpenAI>;
    aiAgent = new AIAgent();
    (aiAgent as any).model = mockModel; // Replace the private model for testing purposes
  });

  describe('transformToJQL', () => {
    it('should transform a user query to JQL', async () => {
      expect.assertions(2); // Added here

      const userQuery = 'Show all open issues';
      const threadId = '123';
      const mockResponse = 'project = XYZ AND status = "Open"';

      mockModel.invoke.mockResolvedValue({
        content: mockResponse,
      } as any);

      const result = await aiAgent.transformToJQL(userQuery, threadId);

      const systemMessage = `[Thread ID: ${threadId}] ${FETCH_ISSUE_PROMPT}`;
      const userMessage = `[Thread ID: ${threadId}] ${userQuery}`;

      expect(mockModel.invoke).toHaveBeenCalledWith([
        new HumanMessage(systemMessage),
        new HumanMessage(userMessage),
      ]);
      expect(result).toBe(mockResponse);
    });

    it('should throw an error if AI invocation fails', async () => {
      expect.assertions(1);

      mockModel.invoke.mockRejectedValue(new Error('Mock Error'));

      await expect(aiAgent.transformToJQL('query')).rejects.toThrow(
        'AI invocation failed',
      );
    });
  });

  describe('getRequiredFieldsForHighchart', () => {
    it('should return the required fields for a Highchart', async () => {
      expect.assertions(2);

      const prompt = 'Generate sales chart';
      const availableFields = ['field1', 'field2', 'field3'];
      const mockResponse = '["field1", "field2"]';

      mockModel.invoke.mockResolvedValue({ content: mockResponse } as any);

      const result = await aiAgent.getRequiredFieldsForHighchart(
        prompt,
        availableFields,
      );

      expect(mockModel.invoke).toHaveBeenCalledWith([
        new HumanMessage(
          REQUIRED_FIELDS_PROMPT.replace('{PROMPT}', prompt).replace(
            '{FIELDS}',
            availableFields.join(', '),
          ),
        ),
      ]);
      expect(result).toStrictEqual(['field1', 'field2']);
    });

    it('should throw an error for invalid JSON response', async () => {
      expect.assertions(1);

      const mockResponse = 'invalid json';

      mockModel.invoke.mockResolvedValue({ content: mockResponse } as any);

      await expect(
        aiAgent.getRequiredFieldsForHighchart('prompt', ['field1']),
      ).rejects.toThrow('Invalid JSON format received from AI');
    });
  });

  describe('generateHighchartData', () => {
    it('should return Highchart data based on the provided fields and data', async () => {
      expect.assertions(2);

      const prompt = 'Generate sales chart';
      const fieldData = [{ field1: 'value1' }, { field1: 'value2' }];
      const mockResponse = '{"chart": "mock-data"}';

      mockModel.invoke.mockResolvedValue({ content: mockResponse } as any);

      const result = await aiAgent.generateHighchartData(prompt, fieldData);

      const expectedContent = GENERATE_HIGHCHART_PROMPT.replace(
        '{PROMPT}',
        prompt,
      ).replace('{DATA}', JSON.stringify(fieldData));

      expect(mockModel.invoke).toHaveBeenCalledWith([
        new HumanMessage(expectedContent),
      ]);
      expect(result).toStrictEqual({ chart: 'mock-data' });
    });

    it('should throw an error if AI invocation fails', async () => {
      expect.assertions(1);

      mockModel.invoke.mockRejectedValue(new Error('Mock Error'));

      await expect(aiAgent.generateHighchartData('prompt', [])).rejects.toThrow(
        'AI invocation failed',
      );
    });

    it('should throw an error for invalid JSON response', async () => {
      expect.assertions(1);

      const mockResponse = 'invalid json';

      mockModel.invoke.mockResolvedValue({ content: mockResponse } as any);

      await expect(aiAgent.generateHighchartData('prompt', [])).rejects.toThrow(
        'Invalid JSON format received from AI',
      );
    });
  });

  describe('invokeAI', () => {
    it('should return a trimmed string response', async () => {
      expect.assertions(1);

      const mockResponse = '   Trimmed response   ';

      mockModel.invoke.mockResolvedValue({ content: mockResponse } as any);

      const result = await (aiAgent as any).invokeAI([
        new HumanMessage('Test'),
      ]);

      expect(result).toBe('Trimmed response');
    });

    it('should throw an error for non-string responses', async () => {
      expect.assertions(1);

      mockModel.invoke.mockResolvedValue({ content: null } as any);

      await expect(
        (aiAgent as any).invokeAI([new HumanMessage('Test')]),
      ).rejects.toThrow('AI invocation failed');
    });
  });
});
