import express from 'express';
import {
  generateHighchartFromBody,
  generateHighchartFromPrompt,
} from './controller';
import { validateCloudId } from '../../middlewares';

const router = express.Router();

router.post('/', generateHighchartFromBody);
router.get('/', validateCloudId, generateHighchartFromPrompt);

export default router;
