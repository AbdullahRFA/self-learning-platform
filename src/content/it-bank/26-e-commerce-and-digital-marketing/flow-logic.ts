export function checkoutAmount(
  itemPrice: number,
  delivery: number,
  fees: number,
  discount: number,
): number {
  return itemPrice + delivery + fees - discount;
}

export const ediPurchaseOrderSteps = [
  "create",
  "map",
  "route",
  "receive-and-map",
  "acknowledge",
] as const;
