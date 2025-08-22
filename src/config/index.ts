import * as dotenv from 'dotenv';

dotenv.config({ path: '../../.env' });

export * from './express';
export const isDev = process.env.NODE_ENV === 'development';
