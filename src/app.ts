import express, { type Express } from 'express';
import { notFoundHandler, errorHandler } from './middlewares/error-handler.js';

export const app: Express = express();

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use(notFoundHandler);
app.use(errorHandler);
