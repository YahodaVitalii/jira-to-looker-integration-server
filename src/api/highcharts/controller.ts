import { catchAsyncErrors } from '../../utils';
import { BadRequest } from '../../exceptions';
import { generateHighchartByData, generateHighchartByPrompt } from './service';
import RequestHeaders from '../../types';

export const generateHighchartFromBody = catchAsyncErrors(async (req, res) => {
  const { highchartGeneratePrompt } = req.query;
  const { data } = req.body;

  if (!highchartGeneratePrompt) {
    throw new BadRequest('Prompt is required');
  }
  if (!data) {
    throw new BadRequest('data is required');
  }

  const highcharts = await generateHighchartByData(
    highchartGeneratePrompt as string,
    data,
  );
  res.status(200).json(highcharts);
});

export const generateHighchartFromPrompt = catchAsyncErrors(
  async (req, res) => {
    const { issueFetchPrompt, highchartGeneratePrompt } = req.query;

    if (!issueFetchPrompt) {
      throw new BadRequest('issueFetchPrompt is required');
    }
    if (!highchartGeneratePrompt) {
      throw new BadRequest('highchartGeneratePrompt is required');
    }

    const requestHeaders: RequestHeaders = {
      accessToken: req.context.accessToken,
      cloudId: req.context.cloudId as string,
    };
    const highcharts = await generateHighchartByPrompt(
      highchartGeneratePrompt as string,
      issueFetchPrompt as string,
      requestHeaders,
    );
    res.status(200).json(highcharts);
  },
);
