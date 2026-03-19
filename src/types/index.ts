// ─── Product ──────────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  price: number;
  emoji: string;
}

// ─── Basket ───────────────────────────────────────────────────────────────────

export interface BasketItem extends Product {
  qty: number;
}

// ─── Offers ───────────────────────────────────────────────────────────────────

export interface AppliedDiscount {
  label: string;
  saving: number;
  affectedItems: string[];
}

export interface Offer {
  id: string;
  label: string;
  description: string;
  apply: (basket: BasketItem[]) => AppliedDiscount | null;
}

// ─── Bill ─────────────────────────────────────────────────────────────────────

export interface Bill {
  subtotal: number;
  discounts: AppliedDiscount[];
  savings: number;
  total: number;
}

// ─── Redux ────────────────────────────────────────────────────────────────────

export interface BasketState {
  items: BasketItem[];
}

export interface RootState {
  basket: BasketState;
}
