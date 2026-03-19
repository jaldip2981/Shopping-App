import type { FC } from "react";
import { selectSubtotal, selectDiscounts, selectSavings, selectTotal } from "../store";
import { useAppSelector } from "../store/hooks";
import { formatGBP } from "../utils/pricing";

const BillSummary: FC = () => {
  const subtotal  = useAppSelector(selectSubtotal);
  const discounts = useAppSelector(selectDiscounts);
  const savings   = useAppSelector(selectSavings);
  const total     = useAppSelector(selectTotal);

  return (
    <div className="bg-bark rounded-2xl p-6 text-white space-y-4 animate-fade-up">
      <h3 className="font-display text-lg font-bold text-gold tracking-wide">
        Bill Summary
      </h3>

      <div className="flex justify-between text-sm font-body text-stone-300">
        <span>Subtotal (before offers)</span>
        <span className="font-semibold text-white">{formatGBP(subtotal)}</span>
      </div>

      {discounts.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-body text-stone-400 uppercase tracking-widest">
            Special Offers Applied
          </p>
          {discounts.map((d, i) => (
            <div
              key={d.label}
              className="flex justify-between text-sm font-body text-gold animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="flex items-center gap-1.5">
                <span>🏷</span>
                {d.label}
              </span>
              <span className="font-bold">−{formatGBP(d.saving)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="border-t border-stone-600" />

      {savings > 0 && (
        <div className="flex justify-between text-sm font-body">
          <span className="text-stone-300">Total Savings</span>
          <span className="font-bold text-gold">−{formatGBP(savings)}</span>
        </div>
      )}

      <div className="flex justify-between items-center pt-1">
        <span className="font-display text-lg font-bold text-white">
          Total Amount
        </span>
        <span className="font-display text-2xl font-bold text-gold">
          {formatGBP(total)}
        </span>
      </div>
    </div>
  );
};

export default BillSummary;
