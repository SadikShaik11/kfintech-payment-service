import express, { type Request, type Response } from 'express';
import { paymentsRouter } from './payments/routes.js';

export const app = express();
app.use(express.json());
app.use('/api/v1/payments', paymentsRouter);

app.get('/health/live', (_req: Request, res: Response) => {
  res.json({ status: 'alive' });
});

app.get('/health/ready', (_req: Request, res: Response) => {
  res.json({ status: 'ready' });
});