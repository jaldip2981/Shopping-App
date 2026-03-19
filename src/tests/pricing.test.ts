import { describe, it, expect } from "vitest";
import {
  calcSubtotal,
  calcDiscounts,
  calcTotalSavings,
  calcItemCost,
  calcBill,
  formatGBP,
} from "../utils/pricing";
import type { BasketItem } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const makeItem = (
  id: string,
  price: number,
  qty: number,
  name?: string
): BasketItem => ({
  id,
  name: name ?? id,
  price,
  qty,
  emoji: "🛒",
});

// ─── calcSubtotal ─────────────────────────────────────────────────────────────

describe("calcSubtotal", () => {
  it("returns 0 for an empty basket", () => {
    expect(calcSubtotal([])).toBe(0);
  });

  it("calculates a single item correctly", () => {
    expect(calcSubtotal([makeItem("bread", 1.1, 1)])).toBeCloseTo(1.1);
  });

  it("calculates multiple items correctly", () => {
    const basket: BasketItem[] = [
      makeItem("bread",  1.1, 3),
      makeItem("soup",   0.6, 1),
      makeItem("butter", 1.2, 1),
    ];
    // 3.30 + 0.60 + 1.20 = 5.10
    expect(calcSubtotal(basket)).toBeCloseTo(5.1);
  });
});

// ─── Offer: Buy 2 Butter → Bread 50% off ─────────────────────────────────────

describe("Offer: Buy 2 Butter → Bread 50% off", () => {
  it("does NOT apply with only 1 butter", () => {
    const basket = [makeItem("butter", 1.2, 1), makeItem("bread", 1.1, 2)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Butter"));
    expect(deal).toBeUndefined();
  });

  it("saves £0.55 for 2 butter + 1 bread", () => {
    const basket = [makeItem("butter", 1.2, 2), makeItem("bread", 1.1, 1)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Butter"));
    expect(deal).toBeDefined();
    expect(deal!.saving).toBeCloseTo(0.55);
  });

  it("saves £1.10 for 4 butter + 3 bread (2 discounted loaves)", () => {
    const basket = [makeItem("butter", 1.2, 4), makeItem("bread", 1.1, 3)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Butter"));
    expect(deal!.saving).toBeCloseTo(1.1);
  });

  it("does NOT apply when bread is absent", () => {
    const basket = [makeItem("butter", 1.2, 2)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Butter"));
    expect(deal).toBeUndefined();
  });

  it("caps discounted loaves to available bread qty", () => {
    const basket = [makeItem("butter", 1.2, 4), makeItem("bread", 1.1, 1)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Butter"));
    expect(deal!.saving).toBeCloseTo(0.55);
  });
});

// ─── Offer: Buy 3 Soup → Bread free ──────────────────────────────────────────

describe("Offer: Buy 3 Soup → Bread free", () => {
  it("does NOT apply with only 2 soups", () => {
    const basket = [makeItem("soup", 0.6, 2), makeItem("bread", 1.1, 1)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Soup"));
    expect(deal).toBeUndefined();
  });

  it("saves £1.10 (1 free bread) for 3 soups + 2 bread", () => {
    const basket = [makeItem("soup", 0.6, 3), makeItem("bread", 1.1, 2)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Soup"));
    expect(deal).toBeDefined();
    expect(deal!.saving).toBeCloseTo(1.1);
  });

  it("does NOT apply when bread is absent", () => {
    const basket = [makeItem("soup", 0.6, 3)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Soup"));
    expect(deal).toBeUndefined();
  });

  it("gives 2 free breads for 6 soups + 3 bread", () => {
    const basket = [makeItem("soup", 0.6, 6), makeItem("bread", 1.1, 3)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Soup"));
    expect(deal!.saving).toBeCloseTo(2.2);
  });
});

// ─── Offer: Buy 2 Milk → 3rd free ────────────────────────────────────────────

describe("Offer: Buy 2 Milk → 3rd free", () => {
  it("does NOT apply for 2 milks", () => {
    const basket = [makeItem("milk", 0.5, 2)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Milk"));
    expect(deal).toBeUndefined();
  });

  it("saves £0.50 for 3 milks", () => {
    const basket = [makeItem("milk", 0.5, 3)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Milk"));
    expect(deal).toBeDefined();
    expect(deal!.saving).toBeCloseTo(0.5);
  });

  it("saves £1.00 for 6 milks (2 free)", () => {
    const basket = [makeItem("milk", 0.5, 6)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Milk"));
    expect(deal!.saving).toBeCloseTo(1.0);
  });
});

// ─── Offer: 10% off Cheese when buying Milk ──────────────────────────────────

describe("Offer: 10% off Cheese when buying Milk", () => {
  it("does NOT apply without milk", () => {
    const basket = [makeItem("cheese", 0.9, 2)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Cheese"));
    expect(deal).toBeUndefined();
  });

  it("saves £0.18 for 2 cheeses when milk is present", () => {
    const basket = [makeItem("milk", 0.5, 1), makeItem("cheese", 0.9, 2)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Cheese"));
    expect(deal).toBeDefined();
    expect(deal!.saving).toBeCloseTo(0.18);
  });

  it("scales correctly for 3 cheeses", () => {
    const basket = [makeItem("milk", 0.5, 1), makeItem("cheese", 0.9, 3)];
    const deal = calcDiscounts(basket).find((d) => d.label.includes("Cheese"));
    expect(deal!.saving).toBeCloseTo(0.27);
  });
});

// ─── calcTotalSavings ─────────────────────────────────────────────────────────

describe("calcTotalSavings", () => {
  it("returns 0 for empty discounts", () => {
    expect(calcTotalSavings([])).toBe(0);
  });

  it("sums multiple savings correctly", () => {
    const discounts = [
      { label: "A", saving: 0.55, affectedItems: ["bread"] },
      { label: "B", saving: 0.40, affectedItems: ["butter"] },
    ];
    expect(calcTotalSavings(discounts)).toBeCloseTo(0.95);
  });
});

// ─── calcItemCost ─────────────────────────────────────────────────────────────

describe("calcItemCost", () => {
  it("returns full price when no discounts apply", () => {
    const item = makeItem("milk", 0.5, 2);
    expect(calcItemCost(item, [])).toBeCloseTo(1.0);
  });

  it("reduces cost when a discount applies to the item", () => {
    const item = makeItem("bread", 1.1, 1);
    const discounts = [{ label: "deal", saving: 0.55, affectedItems: ["bread"] }];
    expect(calcItemCost(item, discounts)).toBeCloseTo(0.55);
  });

  it("never returns a negative cost", () => {
    const item = makeItem("bread", 1.1, 1);
    const discounts = [{ label: "deal", saving: 999, affectedItems: ["bread"] }];
    expect(calcItemCost(item, discounts)).toBe(0);
  });
});

// ─── calcBill (integration) ───────────────────────────────────────────────────

describe("calcBill", () => {
  it("returns all zeros for an empty basket", () => {
    const bill = calcBill([]);
    expect(bill.subtotal).toBe(0);
    expect(bill.savings).toBe(0);
    expect(bill.total).toBe(0);
    expect(bill.discounts).toHaveLength(0);
  });

  it("total equals subtotal when no offers apply", () => {
    const bill = calcBill([makeItem("bread", 1.1, 1)]);
    expect(bill.total).toBeCloseTo(1.1);
    expect(bill.savings).toBe(0);
  });

  it("applies butter+bread: subtotal=3.50, saving=0.55, total=2.95", () => {
    const basket = [makeItem("butter", 1.2, 2), makeItem("bread", 1.1, 1)];
    const bill = calcBill(basket);
    expect(bill.subtotal).toBeCloseTo(3.5);
    expect(bill.savings).toBeCloseTo(0.55);
    expect(bill.total).toBeCloseTo(2.95);
  });

  it("total is never negative", () => {
    const basket = [makeItem("milk", 0.5, 3), makeItem("cheese", 0.9, 1)];
    expect(calcBill(basket).total).toBeGreaterThanOrEqual(0);
  });

  it("applies multiple offers simultaneously", () => {
    const basket = [
      makeItem("butter", 1.2, 2),
      makeItem("bread",  1.1, 1),
      makeItem("milk",   0.5, 3),
    ];
    const bill = calcBill(basket);
    expect(bill.discounts.length).toBeGreaterThanOrEqual(2);
    expect(bill.total).toBeLessThan(bill.subtotal);
  });
});

// ─── formatGBP ────────────────────────────────────────────────────────────────

describe("formatGBP", () => {
  it("formats an integer",        () => expect(formatGBP(1)).toBe("£1.00"));
  it("formats a decimal",         () => expect(formatGBP(4.15)).toBe("£4.15"));
  it("formats zero",              () => expect(formatGBP(0)).toBe("£0.00"));
  it("rounds to 2 decimal places", () => expect(formatGBP(1.999)).toBe("£2.00"));
});
