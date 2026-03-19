import { createSlice, createSelector, type PayloadAction } from "@reduxjs/toolkit";
import type { Product, BasketItem, BasketState, RootState } from "../types";
import { calcBill, calcItemCost } from "../utils/pricing";

const initialState: BasketState = { items: [] };

const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Product>) {
      const product  = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
    },

    incrementItem(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.qty += 1;
    },

    decrementItem(state, action: PayloadAction<string>) {
      const index = state.items.findIndex((i) => i.id === action.payload);
      if (index === -1) return;
      if (state.items[index].qty <= 1) {
        state.items.splice(index, 1);
      } else {
        state.items[index].qty -= 1;
      }
    },

    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    clearBasket(state) {
      state.items = [];
    },
  },
});

export const { addItem, incrementItem, decrementItem, removeItem, clearBasket } =
  basketSlice.actions;

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectBasketItems = (state: RootState): BasketItem[] =>
  state.basket.items;

export const selectTotalItemCount = createSelector(
  selectBasketItems,
  (items): number => items.reduce((sum, i) => sum + i.qty, 0)
);

export const selectIsInBasket =
  (productId: string) =>
  (state: RootState): boolean =>
    state.basket.items.some((i) => i.id === productId);

export const selectBill = createSelector(selectBasketItems, (items) =>
  calcBill(items)
);

export const selectSubtotal  = createSelector(selectBill, (b) => b.subtotal);
export const selectDiscounts = createSelector(selectBill, (b) => b.discounts);
export const selectSavings   = createSelector(selectBill, (b) => b.savings);
export const selectTotal     = createSelector(selectBill, (b) => b.total);

export const selectItemCost =
  (itemId: string) =>
  (state: RootState): number => {
    const item      = state.basket.items.find((i) => i.id === itemId);
    const discounts = selectDiscounts(state);
    if (!item) return 0;
    return calcItemCost(item, discounts);
  };

export default basketSlice.reducer;
