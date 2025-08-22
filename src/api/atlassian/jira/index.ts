import express from 'express';
import { issueRouter } from './issues';
import resourceRouter from './resources';

const router = express.Router();

router.get('/', (req, res) => {
  res.send({ message: 'jira' });
});
router.use('/resources', resourceRouter);
router.use('/issues', issueRouter);

export default router;
