"use client";

import { useState } from "react";
import { useAppDispatch } from "../../redux/hooks";
import { addToCart, Product } from "../../redux/cartSlice";

type AddToCartButtonProps = {
  product: Product;
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setAdded(true);
  };

  return (
    <button
      onClick={handleAddToCart}
      className={`mt-6 w-full cursor-pointer rounded-xl px-8 py-3 font-semibold text-white shadow-sm transition duration-300 active:scale-[0.98] sm:w-fit ${
        added
          ? "bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700"
          : "bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
      }`}
    >
      {added ? "✓ Added to Cart" : "Add to Cart"}
    </button>
  );
}
