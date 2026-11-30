import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const assertion = 'mixed-cart-charges-standard-shipping';
const { shippingQuote } = await import(pathToFileURL(resolve(process.argv[2])));
const quote = shippingQuote([
  { unitCents: 4200, quantity: 1, physical: true },
  { unitCents: 800, quantity: 1, physical: false },
]);

if (quote.subtotalCents !== 5000 || ![0, 795].includes(quote.shippingCents)) {
  throw new Error('The quote changed in a way this regression check does not cover.');
}

const passed = quote.shippingCents === 795;
console.log(JSON.stringify({ assertion, status: passed ? 'pass' : 'expected-failure' }));
process.exitCode = passed ? 0 : 1;
