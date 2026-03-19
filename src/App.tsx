import type { FC } from "react";
import { PRODUCTS } from "./data/products";
import { clearBasket, selectBasketItems, selectTotalItemCount } from "./store";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import ProductCard from "./components/ProductCard";
import BasketItem from "./components/BasketItem";
import BillSummary from "./components/BillSummary";
import OffersPanel from "./components/OffersPanel";

const App: FC = () => {
  const dispatch   = useAppDispatch();
  const items      = useAppSelector(selectBasketItems);
  const totalCount = useAppSelector(selectTotalItemCount);
  const isEmpty    = items.length === 0;

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-bark text-white py-5 px-6 shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-gold tracking-tight">
              Market Basket
            </h1>
            <p className="font-body text-stone-400 text-sm mt-0.5">
              Fresh picks, smart savings
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2">
            <span className="text-xl">🛒</span>
            <span className="font-body font-bold text-white text-lg">{totalCount}</span>
            <span className="font-body text-stone-400 text-sm">items</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Products */}
        <section aria-label="Products">
          <div className="card p-6">
            <h2 className="section-title mb-1">Products</h2>
            <p className="font-body text-stone-400 text-sm mb-4">
              Tap to add items to your basket
            </p>
            <div className="divide-y divide-stone-100">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <OffersPanel />
          </div>
        </section>

        {/* Basket */}
        <section aria-label="Basket">
          <div className="card p-6 min-h-[200px]">
            <div className="flex items-center justify-between mb-1">
              <h2 className="section-title">Basket</h2>
              {!isEmpty && (
                <button
                  onClick={() => dispatch(clearBasket())}
                  className="text-xs font-body text-stone-400 hover:text-ember transition-colors underline underline-offset-2"
                >
                  Clear all
                </button>
              )}
            </div>

            <p className="font-body text-stone-400 text-sm mb-4">
              {isEmpty
                ? "Your basket is empty"
                : `${totalCount} item${totalCount !== 1 ? "s" : ""} added`}
            </p>

            {isEmpty ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="text-5xl mb-4">🛒</span>
                <p className="font-body font-medium text-stone-400">
                  Add some items to get started
                </p>
                <p className="font-body text-stone-300 text-sm mt-1">
                  Special offers will be applied automatically
                </p>
              </div>
            ) : (
              <>
                <div className="divide-y divide-stone-100">
                  {items.map((item) => (
                    <BasketItem key={item.id} item={item} />
                  ))}
                </div>
                <div className="mt-6">
                  <BillSummary />
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
