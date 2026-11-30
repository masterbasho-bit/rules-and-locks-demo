import { cartTotals } from './cart-totals.mjs';
import { qualifiesForFreeShipping, STANDARD_SHIPPING_CENTS } from './shipping-policy.mjs';

export function shippingQuote(lines) {
  const { subtotalCents, physicalSubtotalCents } = cartTotals(lines);
  if (physicalSubtotalCents === 0) return { subtotalCents, shippingCents: 0 };
  const shippingCents = qualifiesForFreeShipping(physicalSubtotalCents) ? 0 : STANDARD_SHIPPING_CENTS;
  return { subtotalCents, shippingCents };
}
