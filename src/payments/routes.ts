import { Router, type Request, type Response } from 'express';
import { randomUUID } from 'node:crypto';
import { findById, save, type Payment } from './store.js';

const FEE_PAISE = 2000;

export const paymentsRouter = Router();

paymentsRouter.post('/', (req: Request, res: Response) => {
  const { amountPaise, upiId } = req.body ?? {};

  if (!Number.isInteger(amountPaise) || amountPaise <= 0) {
    res.status(400).json({ error: 'amountPaise must be a positive whole number' });
    return;
  }
  if (typeof upiId !== 'string' || !upiId.includes('@')) {
    res.status(400).json({ error: 'upiId is invalid' });
    return;
  }

  const payment: Payment = {
    id: randomUUID(),
    amountPaise,
    feePaise: FEE_PAISE,
    upiId,
    status: 'CREATED',
    createdAt: new Date().toISOString(),
  };
  save(payment);
  res.status(201).json(payment);
});

paymentsRouter.get('/:id', (req: Request<{ id: string }>, res: Response) => {
  const payment = findById(req.params.id);
  if (!payment) {
    res.status(404).json({ error: 'payment not found' });
    return;
  }
  res.json(payment);
});
