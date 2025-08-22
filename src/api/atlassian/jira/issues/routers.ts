import express from 'express';
import fetchIssues from './controller';
import { validateCloudId } from '../../../../middlewares';

const router = express.Router();

router.get('/', validateCloudId, fetchIssues);

export default router;
