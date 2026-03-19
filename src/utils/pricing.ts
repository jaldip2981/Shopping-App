import type { BasketItem, AppliedDiscount, Bill } from "../types";
import { OFFERS } from "../data/products";

export const formatGBP = (amount: number): string =>
  `£${Number(amount).toFixed(2)}`;

export const calcSubtotal = (items: BasketItem[]): number =>
  items.reduce((sum, i) => sum + i.price * i.qty, 0);


// Calculate applicable discounts for the basket items
export const calcDiscounts = (items: BasketItem[]): AppliedDiscount[] =>
  OFFERS.map((o) => o.apply(items)).filter(
    (d): d is AppliedDiscount => d !== null
  );

  // Calculate total savings from the applied discounts
  
export const calcTotalSavings = (discounts: AppliedDiscount[]): number =>
  discounts.reduce((sum, d) => sum + d.saving, 0);

export const calcItemCost = (
  item: BasketItem,
  discounts: AppliedDiscount[]
): number => {
  const itemSavings = discounts
    .filter((d) => d.affectedItems.includes(item.id))
    .reduce((sum, d) => sum + d.saving, 0);
  return parseFloat(
    Math.max(0, item.price * item.qty - itemSavings).toFixed(2)
  );
};

export const calcBill = (items: BasketItem[]): Bill => {
  const subtotal  = parseFloat(calcSubtotal(items).toFixed(2));
  const discounts = calcDiscounts(items);
  const savings   = parseFloat(calcTotalSavings(discounts).toFixed(2));
  const total     = parseFloat(Math.max(0, subtotal - savings).toFixed(2));
  return { subtotal, discounts, savings, total };
};
