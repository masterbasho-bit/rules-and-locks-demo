export function cartTotals(lines) {
  return lines.reduce((totals, { unitCents, quantity, physical }) => {
    const amountCents = unitCents * quantity;
    return {
      subtotalCents: totals.subtotalCents + amountCents,
      physicalSubtotalCents: totals.physicalSubtotalCents + (physical ? amountCents : 0),
    };
  }, { subtotalCents: 0, physicalSubtotalCents: 0 });
}
