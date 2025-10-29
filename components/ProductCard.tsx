import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { BadgeCheckIcon, PackageIcon } from "./icons";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-base-200 bg-white/70 shadow-sm transition hover:-translate-y-2 hover:border-emerald/60 dark:border-base-800 dark:bg-base-900">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.heroMedia}
          alt={product.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 320px, 100vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          {product.badges?.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-emerald shadow"
            >
              <BadgeCheckIcon className="h-3 w-3" />
              {badge}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <Link
            href={`/product/${product.handle}`}
            className="text-lg font-semibold text-base-900 transition hover:text-emerald"
          >
            {product.title}
          </Link>
          <span className="text-sm text-base-500">${product.price}/m²</span>
        </div>
        <p className="text-sm text-base-500 line-clamp-3">
          {product.description}
        </p>
        <div className="flex flex-wrap gap-2 text-xs text-base-400">
          {product.finish.map((finish) => (
            <span key={finish} className="rounded-full bg-base/60 px-3 py-1">
              {finish}
            </span>
          ))}
          <span className="rounded-full bg-base/60 px-3 py-1">
            Slip {product.slipRating}
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-base-200 pt-4 text-xs text-base-400 dark:border-base-800">
          <span>{product.rating.toFixed(1)} ★ ({product.reviewsCount})</span>
          <span className="inline-flex items-center gap-1 text-emerald">
            <PackageIcon className="h-3.5 w-3.5" />
            Samples
          </span>
        </div>
      </div>
    </article>
  );
}
