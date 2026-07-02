"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cart";

export default function Navbar() {
  const storeTotalItems = useCartStore((state) => state.getTotalItems());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = mounted ? storeTotalItems : 0;

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-neutral-900">
          <ShoppingBag className="h-6 w-6" />
          Shopfront
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="hidden text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 sm:inline"
          >
            Shop
          </Link>

          <Link
            href="/live"
            className="hidden text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 sm:inline"
          >
            Live API
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center gap-1 text-neutral-900"
            aria-label={`Cart with ${totalItems} items`}
          >
            <ShoppingCart className="h-6 w-6" />
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-neutral-900 px-1 text-xs font-semibold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
