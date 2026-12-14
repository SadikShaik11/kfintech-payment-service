export type Payment = {
  id: string;
  amountPaise: number;
  feePaise: number;
  upiId: string;
  status: 'CREATED';
  createdAt: string;
};

const payments = new Map<string, Payment>();

export function save(payment: Payment): void {
  payments.set(payment.id, payment);
}

export function findById(id: string): Payment | undefined {
  return payments.get(id);
}
