"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import CartItemRow from "./CartItemRow";

export default function CartView() {
  const items = useCartStore((state) => state.items);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const totalPrice = useCartStore((state) => state.getTotalPrice());

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-300 py-24 text-center">
        <ShoppingBag className="mb-4 h-12 w-12 text-neutral-300" />
        <p className="text-base font-medium text-neutral-900">Your cart is empty</p>
        <p className="mt-1 text-sm text-neutral-500">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-md bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <div className="flex-1">
        {items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>

      <div className="h-fit w-full rounded-lg border border-neutral-200 p-6 lg:w-72">
        <h2 className="text-sm font-semibold text-neutral-900">Order Summary</h2>
        <div className="mt-4 flex justify-between text-sm text-neutral-600">
          <span>Items</span>
          <span>{totalItems}</span>
        </div>
        <div className="mt-2 flex justify-between text-sm font-semibold text-neutral-900">
          <span>Subtotal</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <Link
          href="/"
          className="mt-6 block w-full rounded-md bg-neutral-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
