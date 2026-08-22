"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function StoreHeader() {
  const { totalItems, totalPrice } = useCart();

  return (
    <div className="w-full bg-white border-b sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-gray-900">
          Demo Fashion Store
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/manage-products"
            className="text-sm font-medium text-gray-600 hover:text-teal-600 transition"
          >
            Manage Products
          </Link>
          <Link
            href="/checkout"
            className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition"
          >
            🛒 Cart ({totalItems}) — ${totalPrice.toFixed(2)}
          </Link>
        </div>
      </div>
    </div>
  );
}