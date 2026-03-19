

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Run all unit tests once
npm run test:watch   # Watch mode
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

---

## 🗂 Project Structure

```
shopping-app/
├── index.html                        ← Vite entry point
├── vite.config.ts                    ← Vite + Vitest config
├── tsconfig.json                     ← TypeScript 5 config
├── tailwind.config.js                ← Tailwind custom tokens
├── postcss.config.js
└── src/
    ├── types/
    │   └── index.ts                  ← Product, BasketItem, Bill, Offer, RootState
    ├── data/
    │   └── products.ts               ← Typed product list + offer rules
    ├── utils/
    │   └── pricing.ts                ← Pure typed functions: calcBill, formatGBP…
    ├── store/
    │   ├── basketSlice.ts            ← createSlice: actions + selectors
    │   ├── store.ts                  ← configureStore + AppDispatch
    │   ├── hooks.ts                  ← useAppDispatch / useAppSelector
    │   └── index.ts                  ← Barrel export
    ├── components/
    │   ├── ProductCard.tsx
    │   ├── BasketItem.tsx
    │   ├── BillSummary.tsx
    │   └── OffersPanel.tsx
    ├── tests/
    │   ├── setup.ts                  ← @testing-library/jest-dom setup
    │   ├── pricing.test.ts           ← 20+ pricing utility tests
    │   └── basketSlice.test.ts       ← 25+ Redux actions + selector tests
    ├── App.tsx
    ├── index.tsx                     ← ReactDOM + <Provider>
    └── index.css                     ← Tailwind directives
```












