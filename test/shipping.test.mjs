import test from 'node:test';
import assert from 'node:assert/strict';
import { shippingQuote } from '../src/shipping-quote.mjs';

test('ships physical items free at the threshold', () => {
  assert.deepEqual(shippingQuote([{ unitCents: 2500, quantity: 2, physical: true }]),
    { subtotalCents: 5000, shippingCents: 0 });
});

test('charges shipping below the threshold', () => {
  assert.deepEqual(shippingQuote([{ unitCents: 4200, quantity: 1, physical: true }]),
    { subtotalCents: 4200, shippingCents: 795 });
});

test('does not charge shipping for a digital-only cart', () => {
  assert.deepEqual(shippingQuote([{ unitCents: 6000, quantity: 1, physical: false }]),
    { subtotalCents: 6000, shippingCents: 0 });
});

test('digital items do not qualify physical merchandise for free shipping', () => {
  const lines = [
    { unitCents: 4200, quantity: 1, physical: true },
    { unitCents: 800, quantity: 1, physical: false },
  ];
  assert.deepEqual(shippingQuote(lines), { subtotalCents: 5000, shippingCents: 795 });
});
