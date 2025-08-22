import express from 'express';
import jiraRouter from './jira';

const router = express.Router();

router.get('/', (req, res) => {
  res.send({ message: 'atlassian' });
});

router.use('/jira', jiraRouter);

export default router;
