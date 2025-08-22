import express from 'express';
import atlassianRouter from './atlassian';
import highchartRouter from './highcharts/routers';
import { requestContext, validateToken } from '../middlewares';

const router = express.Router();
router.use(requestContext, validateToken);

router.get('/', (req, res) => {
  res.send({ message: 'ok' });
});

router.use('/atlassian', atlassianRouter);
router.use('/highcharts', highchartRouter);

export default router;
