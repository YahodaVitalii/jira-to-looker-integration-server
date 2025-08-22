import express from 'express';
import fetchResources from './controller';

const router = express.Router();

router.get('/', fetchResources);

export default router;
