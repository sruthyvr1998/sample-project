"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { CartItem, useCartStore } from "@/store/cart";
import QuantitySelector from "./QuantitySelector";

export default function CartItemRow({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  return (
    <div className="flex items-center gap-4 border-b border-neutral-200 py-4">
      <Link href={`/product/${item.slug}`} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-neutral-100">
        <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
      </Link>

      <div className="flex flex-1 flex-col gap-1">
        <Link href={`/product/${item.slug}`} className="text-sm font-medium text-neutral-900 hover:underline">
          {item.name}
        </Link>
        <p className="text-sm text-neutral-500">${item.price.toFixed(2)}</p>
      </div>

      <QuantitySelector
        quantity={item.quantity}
        onChange={(quantity) => updateQuantity(item.id, quantity)}
      />

      <p className="w-20 text-right text-sm font-semibold text-neutral-900">
        ${(item.price * item.quantity).toFixed(2)}
      </p>

      <button
        type="button"
        onClick={() => removeFromCart(item.id)}
        className="text-neutral-400 transition-colors hover:text-red-600"
        aria-label={`Remove ${item.name} from cart`}
      >
        <Trash2 className="h-5 w-5" />
      </button>
    </div>
  );
}
