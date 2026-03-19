import { describe, it, expect } from "vitest";
import basketReducer, {
  addItem,
  incrementItem,
  decrementItem,
  removeItem,
  clearBasket,
  selectTotalItemCount,
  selectBill,
  selectIsInBasket,
  selectDiscounts,
  selectSubtotal,
  selectTotal,
} from "../store/basketSlice";
import type { BasketItem, BasketState, RootState } from "../types";

// ─── Fixtures ─────────────────────────────────────────────────────────────────

const bread  = { id: "bread",  name: "Bread",  price: 1.1,  emoji: "🍞" };
const butter = { id: "butter", name: "Butter", price: 1.2,  emoji: "🧈" };
const milk   = { id: "milk",   name: "Milk",   price: 0.5,  emoji: "🥛" };
const cheese = { id: "cheese", name: "Cheese", price: 0.9,  emoji: "🧀" };
const soup   = { id: "soup",   name: "Soup",   price: 0.6,  emoji: "🍲" };

const emptyState: BasketState = { items: [] };

const makeState = (items: BasketItem[]): RootState => ({
  basket: { items },
});

// ─── reducer: addItem ─────────────────────────────────────────────────────────

describe("reducer: addItem", () => {
  it("adds new item with qty=1 to empty basket", () => {
    const state = basketReducer(emptyState, addItem(bread));
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({ id: "bread", qty: 1 });
  });

  it("increments qty when same product added again", () => {
    const s1 = basketReducer(emptyState, addItem(bread));
    const s2 = basketReducer(s1, addItem(bread));
    expect(s2.items).toHaveLength(1);
    expect(s2.items[0].qty).toBe(2);
  });

  it("adds a second different product alongside the first", () => {
    const s1 = basketReducer(emptyState, addItem(bread));
    const s2 = basketReducer(s1, addItem(milk));
    expect(s2.items).toHaveLength(2);
  });

  it("preserves all product fields on add", () => {
    const state = basketReducer(emptyState, addItem(butter));
    expect(state.items[0]).toMatchObject({
      id: "butter", name: "Butter", price: 1.2, emoji: "🧈",
    });
  });
});

// ─── reducer: incrementItem ───────────────────────────────────────────────────

describe("reducer: incrementItem", () => {
  it("increments qty of the target item", () => {
    const init  = { items: [{ ...bread, qty: 2 }] };
    const state = basketReducer(init, incrementItem("bread"));
    expect(state.items[0].qty).toBe(3);
  });

  it("does not affect other items", () => {
    const init  = { items: [{ ...bread, qty: 1 }, { ...milk, qty: 2 }] };
    const state = basketReducer(init, incrementItem("bread"));
    expect(state.items.find((i) => i.id === "milk")?.qty).toBe(2);
  });

  it("does nothing for unknown id", () => {
    const init  = { items: [{ ...bread, qty: 1 }] };
    const state = basketReducer(init, incrementItem("unknown"));
    expect(state.items[0].qty).toBe(1);
  });
});

// ─── reducer: decrementItem ───────────────────────────────────────────────────

describe("reducer: decrementItem", () => {
  it("decrements qty when qty > 1", () => {
    const init  = { items: [{ ...bread, qty: 3 }] };
    const state = basketReducer(init, decrementItem("bread"));
    expect(state.items[0].qty).toBe(2);
  });

  it("removes item when qty reaches 0", () => {
    const init  = { items: [{ ...bread, qty: 1 }] };
    const state = basketReducer(init, decrementItem("bread"));
    expect(state.items).toHaveLength(0);
  });

  it("does not affect other items when one is removed", () => {
    const init  = { items: [{ ...bread, qty: 1 }, { ...milk, qty: 2 }] };
    const state = basketReducer(init, decrementItem("bread"));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe("milk");
  });

  it("does nothing for unknown id", () => {
    const init  = { items: [{ ...bread, qty: 2 }] };
    const state = basketReducer(init, decrementItem("unknown"));
    expect(state.items[0].qty).toBe(2);
  });
});

// ─── reducer: removeItem ──────────────────────────────────────────────────────

describe("reducer: removeItem", () => {
  it("removes item by id regardless of qty", () => {
    const init  = { items: [{ ...bread, qty: 5 }, { ...milk, qty: 1 }] };
    const state = basketReducer(init, removeItem("bread"));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe("milk");
  });

  it("does nothing for unknown id", () => {
    const init  = { items: [{ ...bread, qty: 1 }] };
    const state = basketReducer(init, removeItem("unknown"));
    expect(state.items).toHaveLength(1);
  });
});

// ─── reducer: clearBasket ─────────────────────────────────────────────────────

describe("reducer: clearBasket", () => {
  it("empties a basket with multiple items", () => {
    const init  = { items: [{ ...bread, qty: 2 }, { ...milk, qty: 3 }] };
    const state = basketReducer(init, clearBasket());
    expect(state.items).toHaveLength(0);
  });

  it("is idempotent on an already-empty basket", () => {
    const state = basketReducer(emptyState, clearBasket());
    expect(state.items).toHaveLength(0);
  });
});

// ─── selector: selectTotalItemCount ──────────────────────────────────────────

describe("selector: selectTotalItemCount", () => {
  it("returns 0 for empty basket", () => {
    expect(selectTotalItemCount(makeState([]))).toBe(0);
  });

  it("sums all item quantities", () => {
    const state = makeState([{ ...bread, qty: 3 }, { ...milk, qty: 2 }]);
    expect(selectTotalItemCount(state)).toBe(5);
  });
});

// ─── selector: selectIsInBasket ───────────────────────────────────────────────

describe("selector: selectIsInBasket", () => {
  it("returns true when product is in basket", () => {
    expect(selectIsInBasket("bread")(makeState([{ ...bread, qty: 1 }]))).toBe(true);
  });

  it("returns false when product is absent", () => {
    expect(selectIsInBasket("bread")(makeState([{ ...milk, qty: 1 }]))).toBe(false);
  });

  it("returns false for empty basket", () => {
    expect(selectIsInBasket("bread")(makeState([]))).toBe(false);
  });
});

// ─── selector: selectBill ────────────────────────────────────────────────────

describe("selector: selectBill", () => {
  it("returns zero bill for empty basket", () => {
    const bill = selectBill(makeState([]));
    expect(bill.subtotal).toBe(0);
    expect(bill.savings).toBe(0);
    expect(bill.total).toBe(0);
    expect(bill.discounts).toHaveLength(0);
  });

  it("calculates butter+bread: subtotal=3.50, saving=0.55, total=2.95", () => {
    const state = makeState([{ ...butter, qty: 2 }, { ...bread, qty: 1 }]);
    const bill  = selectBill(state);
    expect(bill.subtotal).toBeCloseTo(3.5);
    expect(bill.savings).toBeCloseTo(0.55);
    expect(bill.total).toBeCloseTo(2.95);
  });

  it("calculates milk 3-for-2: subtotal=1.50, saving=0.50, total=1.00", () => {
    const state = makeState([{ ...milk, qty: 3 }]);
    const bill  = selectBill(state);
    expect(bill.subtotal).toBeCloseTo(1.5);
    expect(bill.savings).toBeCloseTo(0.5);
    expect(bill.total).toBeCloseTo(1.0);
  });
});

// ─── selector: selectSubtotal / selectTotal ───────────────────────────────────

describe("selectors: selectSubtotal and selectTotal", () => {
  it("selectSubtotal returns pre-offer price", () => {
    const state = makeState([{ ...bread, qty: 2 }, { ...soup, qty: 1 }]);
    expect(selectSubtotal(state)).toBeCloseTo(2.8);
  });

  it("selectTotal is less than subtotal when offers apply", () => {
    const state = makeState([{ ...butter, qty: 2 }, { ...bread, qty: 1 }]);
    expect(selectTotal(state)).toBeLessThan(selectSubtotal(state));
  });
});

// ─── selector: selectDiscounts ────────────────────────────────────────────────

describe("selector: selectDiscounts", () => {
  it("returns empty array when no offers apply", () => {
    const state = makeState([{ ...bread, qty: 1 }]);
    expect(selectDiscounts(state)).toHaveLength(0);
  });

  it("returns one discount for butter+bread deal", () => {
    const state = makeState([{ ...butter, qty: 2 }, { ...bread, qty: 1 }]);
    const discounts = selectDiscounts(state);
    expect(discounts).toHaveLength(1);
    expect(discounts[0].affectedItems).toContain("bread");
  });

  it("returns two discounts when butter+bread and milk offers both apply", () => {
    const state = makeState([
      { ...butter, qty: 2 },
      { ...bread,  qty: 1 },
      { ...milk,   qty: 3 },
    ]);
    expect(selectDiscounts(state).length).toBeGreaterThanOrEqual(2);
  });

  it("cheese+milk offer returns correct saving", () => {
    const state = makeState([{ ...milk, qty: 1 }, { ...cheese, qty: 2 }]);
    const deal = selectDiscounts(state).find((d) =>
      d.affectedItems.includes("cheese")
    );
    expect(deal).toBeDefined();
    expect(deal!.saving).toBeCloseTo(0.18);
  });
});
