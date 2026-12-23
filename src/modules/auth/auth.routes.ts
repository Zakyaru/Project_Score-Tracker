import express from 'express';
import { registerSchema } from './auth.schemas.js';
import { register } from './auth.service.js';

export const authRouter = express.Router();

authRouter.post('/register', async (req, res) => {
  const input = registerSchema.parse(req.body);
  const user = await register(input);

  res.status(201).json(user);
});
