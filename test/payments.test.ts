import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { app } from '../src/app.js';

let server: Server;
let url: string;

before(() => {
  server = app.listen(0); // 0 = any free port
  url = `http://localhost:${(server.address() as AddressInfo).port}/api/v1/payments`;
});
after(() => {
  server.close();
});

function pay(amountPaise: number) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amountPaise, upiId: 'ravi@upi' }),
  });
}

test('creates a payment with a 2 rupee fee', async () => {
  const res = await pay(50000);
  assert.equal(res.status, 201);
  const body = (await res.json()) as { feePaise: number };
  assert.equal(body.feePaise, 200);
});

test('rejects a negative amount', async () => {
  const res = await pay(-5);
  assert.equal(res.status, 400);
});