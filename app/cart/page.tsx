import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review the items in your shopping cart.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-8 text-2xl font-bold text-neutral-900">Your Cart</h1>
      <CartView />
    </div>
  );
}
