import type { FC } from "react";
import type { Product } from "../types";
import { addItem, selectIsInBasket } from "../store";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { formatGBP } from "../utils/pricing";

interface ProductCardProps {
  product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const dispatch = useAppDispatch();
  const inBasket = useAppSelector(selectIsInBasket(product.id));

  return (
    <div className="flex items-center justify-between py-4 px-1">
      <div className="flex items-center gap-3">
        <span className="text-2xl" role="img" aria-label={product.name}>
          {product.emoji}
        </span>
        <div>
          <p className="font-body font-medium text-bark text-[15px]">
            {product.name}
          </p>
          <p className="font-body text-stone-400 text-sm">
            {formatGBP(product.price)}
          </p>
        </div>
      </div>

      <button
        onClick={() => dispatch(addItem(product))}
        aria-label={`Add ${product.name} to basket`}
        className={`px-5 py-2 rounded-xl text-sm font-semibold font-body
          transition-all duration-200 active:scale-95
          ${
            inBasket
              ? "bg-sage-light text-sage border border-sage"
              : "bg-sage text-white shadow-sm hover:shadow-md hover:bg-opacity-90"
          }`}
      >
        {inBasket ? "Add More" : "Add"}
      </button>
    </div>
  );
};

export default ProductCard;
