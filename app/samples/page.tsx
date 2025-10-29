import Link from "next/link";
import { products } from "@/lib/data";

export default function SamplesPage() {
  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-base-200 bg-white/80 p-8 shadow-sm dark:border-base-700 dark:bg-base-900">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Samples
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-base-900 dark:text-white">
          Order tile samples with tracked delivery.
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-base-500">
          Select up to six samples, ship globally with customs-ready
          documentation. Persian and English support across the experience.
        </p>
      </header>
      <section className="rounded-3xl border border-base-200 bg-base/40 p-6 dark:border-base-700">
        <h2 className="text-lg font-semibold text-base-900 dark:text-white">
          Available samples
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {products.map((product) => (
            <li
              key={product.handle}
              className="flex items-center justify-between rounded-2xl border border-base-200 bg-white/70 p-4 text-sm text-base-500 dark:border-base-700 dark:bg-base-900"
            >
              <div>
                <p className="font-semibold text-base-900 dark:text-white">
                  {product.title}
                </p>
                <p className="text-xs text-base-400">
                  {product.collection} · Slip {product.slipRating}
                </p>
              </div>
              <Link
                href={`/product/${product.handle}`}
                className="rounded-full border border-emerald/40 px-4 py-2 text-xs font-semibold text-emerald transition hover:border-emerald hover:bg-emerald/10"
              >
                Add sample
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
