"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cart";
import QuantitySelector from "./QuantitySelector";

export default function AddToCartButton({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setConfirmed(true);
    setTimeout(() => setConfirmed(false), 2000);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-neutral-700">Quantity</span>
        <QuantitySelector quantity={quantity} onChange={setQuantity} />
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!product.inStock}
        className="flex items-center justify-center gap-2 rounded-md bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300"
      >
        {confirmed ? (
          <>
            <Check className="h-4 w-4" />
            Added to cart
          </>
        ) : product.inStock ? (
          "Add to Cart"
        ) : (
          "Out of Stock"
        )}
      </button>
    </div>
  );
}
