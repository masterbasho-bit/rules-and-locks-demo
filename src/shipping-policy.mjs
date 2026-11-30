export const STANDARD_SHIPPING_CENTS = 795;
export const FREE_SHIPPING_THRESHOLD_CENTS = 5000;

export function qualifiesForFreeShipping(eligibleSubtotalCents) {
  return eligibleSubtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS;
}
