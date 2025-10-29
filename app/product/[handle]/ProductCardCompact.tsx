"use client";

import { Product } from "@/lib/types";
import Link from "next/link";

interface ProductCardCompactProps {
  product: Product;
}

export default function ProductCardCompact({
  product
}: ProductCardCompactProps) {
  return (
    <Link
      href={`/product/${product.handle}`}
      className="flex flex-col gap-2 rounded-3xl border border-base-200 bg-white/70 p-5 text-sm text-base-500 transition hover:border-emerald dark:border-base-700 dark:bg-base-900"
    >
      <span className="text-xs uppercase tracking-[0.2em] text-base-400">
        {product.collection}
      </span>
      <span className="text-base font-semibold text-base-900 dark:text-white">
        {product.title}
      </span>
      <span>${product.price}/m² · Slip {product.slipRating}</span>
      <span className="text-xs text-emerald">View details →</span>
    </Link>
  );
}
