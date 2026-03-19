import type { FC } from "react";
import type { BasketItem as BasketItemType } from "../types";
import { incrementItem, decrementItem, selectItemCost } from "../store";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { formatGBP } from "../utils/pricing";

interface BasketItemProps {
  item: BasketItemType;
}

const BasketItem: FC<BasketItemProps> = ({ item }) => {
  const dispatch = useAppDispatch();
  const itemCost = useAppSelector(selectItemCost(item.id));
  const subtotal = parseFloat((item.price * item.qty).toFixed(2));
  const hasSaving = itemCost < subtotal;
  const saving    = parseFloat((subtotal - itemCost).toFixed(2));

  return (
    <div className="py-5 animate-slide-in">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xl" role="img" aria-label={item.name}>
            {item.emoji}
          </span>
          <div className="min-w-0">
            <p className="font-body font-semibold text-bark text-[15px] truncate">
              {item.name}
            </p>
            <p className="text-stone-400 text-xs font-body">
              {formatGBP(item.price)} each
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => dispatch(decrementItem(item.id))}
            aria-label={`Decrease ${item.name} quantity`}
            className="btn-minus"
          >
            −
          </button>
          <span className="font-body font-bold text-bark w-5 text-center text-[15px]">
            {item.qty}
          </span>
          <button
            onClick={() => dispatch(incrementItem(item.id))}
            aria-label={`Increase ${item.name} quantity`}
            className="btn-plus"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-3 ml-9 space-y-1">
        <div className="flex justify-between text-sm text-stone-400 font-body">
          <span>Item price</span>
          <span>
            {formatGBP(item.price)} × {item.qty} = {formatGBP(subtotal)}
          </span>
        </div>

        {hasSaving && (
          <div className="flex justify-between text-sm font-semibold font-body text-ember animate-fade-up">
            <span>🏷 Savings</span>
            <span>−{formatGBP(saving)}</span>
          </div>
        )}

        <div className="flex justify-between text-sm font-bold font-body text-bark pt-1 border-t border-stone-100">
          <span>Item cost</span>
          <span>{formatGBP(itemCost)}</span>
        </div>
      </div>
    </div>
  );
};

export default BasketItem;
