import type { Product, Offer, BasketItem, AppliedDiscount } from "../types";

export const PRODUCTS: Product[] = [
  { id: "bread",  name: "Bread",  price: 1.10, emoji: "🍞" },
  { id: "milk",   name: "Milk",   price: 0.50, emoji: "🥛" },
  { id: "cheese", name: "Cheese", price: 0.90, emoji: "🧀" },
  { id: "soup",   name: "Soup",   price: 0.60, emoji: "🍲" },
  { id: "butter", name: "Butter", price: 1.20, emoji: "🧈" },
];

export const OFFERS: Offer[] = [
  {
    id: "butter_bread_deal",
    label: "Buy 2 Butter → Bread 50% off",
    description: "Buy 2 tins of Butter and get a loaf of Bread half price",
    apply: (basket: BasketItem[]): AppliedDiscount | null => {
      const butter = basket.find((i) => i.id === "butter");
      const bread  = basket.find((i) => i.id === "bread");
      if (!butter || !bread || butter.qty < 2) return null;
      const discountedLoaves = Math.min(Math.floor(butter.qty / 2), bread.qty);
      if (discountedLoaves === 0) return null;
      return {
        label: `Buy 2 Butter → ${discountedLoaves} Bread 50% off`,
        saving: parseFloat((discountedLoaves * bread.price * 0.5).toFixed(2)),
        affectedItems: ["bread"],
      };
    },
  },
  {
    id: "soup_bread_deal",
    label: "Buy 3 Soup → Bread free",
    description: "Buy 3 tins of Soup and get a loaf of Bread for free",
    apply: (basket: BasketItem[]): AppliedDiscount | null => {
      const soup  = basket.find((i) => i.id === "soup");
      const bread = basket.find((i) => i.id === "bread");
      if (!soup || !bread || soup.qty < 3) return null;
      const freeLoaves = Math.min(Math.floor(soup.qty / 3), bread.qty);
      if (freeLoaves === 0) return null;
      return {
        label: `Buy 3 Soup → ${freeLoaves} Bread free`,
        saving: parseFloat((freeLoaves * bread.price).toFixed(2)),
        affectedItems: ["bread"],
      };
    },
  },
  {
    id: "milk_3for2",
    label: "Buy 2 Milk → get 3rd free",
    description: "Buy any 2 milks and get the 3rd one free",
    apply: (basket: BasketItem[]): AppliedDiscount | null => {
      const milk = basket.find((i) => i.id === "milk");
      if (!milk || milk.qty < 3) return null;
      const freePints = Math.floor(milk.qty / 3);
      return {
        label: `Buy 2 Milk, get ${freePints} free`,
        saving: parseFloat((freePints * milk.price).toFixed(2)),
        affectedItems: ["milk"],
      };
    },
  },
  {
    id: "cheese_milk_discount",
    label: "10% off Cheese when buying Milk",
    description: "Buy any Milk and get 10% off all Cheese",
    apply: (basket: BasketItem[]): AppliedDiscount | null => {
      const milk   = basket.find((i) => i.id === "milk");
      const cheese = basket.find((i) => i.id === "cheese");
      if (!milk || !cheese || milk.qty === 0 || cheese.qty === 0) return null;
      return {
        label: `10% off ${cheese.qty} Cheese (with Milk)`,
        saving: parseFloat((cheese.qty * cheese.price * 0.1).toFixed(2)),
        affectedItems: ["cheese"],
      };
    },
  },
];
