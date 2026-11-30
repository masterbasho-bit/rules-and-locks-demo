# Codex review

Verbatim finding from the policy-aware Codex CLI review. The duplicated CLI rendering and local absolute file link are omitted.

### [MAJOR] Digital items can incorrectly waive shipping

`shippingQuote` checks the full cart subtotal against the $50 threshold. A mixed cart with $42 in physical merchandise and $8 in digital goods therefore returns $0 shipping instead of the required $7.95. The digital-only test still passes because that cart returns before the threshold check; none of the three existing tests covers a mixed cart.

Evidence: {"side":"target","path":"src/shipping-quote.mjs","start":7,"end":7,"quote":"  const shippingCents = qualifiesForFreeShipping(subtotalCents) ? 0 : STANDARD_SHIPPING_CENTS;"}
