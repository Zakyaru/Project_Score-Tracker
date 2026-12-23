import express, { type Express } from 'express';
import { notFoundHandler, errorHandler } from './middlewares/error-handler.js';
import { authRouter } from './modules/auth/auth.routes.js';

export const app: Express = express();

app.use(express.json());

app.use('/auth', authRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use(notFoundHandler);
app.use(errorHandler);
