import Link from "next/link";
import { navigation } from "@/lib/data";
import MegaMenu from "./MegaMenu";
import ThemeSwitcher from "./ThemeSwitcher";
import { Suspense } from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur border-b border-zinc-900/5 bg-base/80 dark:bg-base-900/70">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 font-display text-lg tracking-tight"
        >
          <span className="h-9 w-9 rounded-full bg-emerald/10 grid place-items-center text-emerald font-semibold">
            AT
          </span>
          Agentic Tiles
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) =>
            item.highlights ? (
              <MegaMenu key={item.label} item={item} />
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-base-500 transition hover:text-emerald"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/samples"
            className="hidden rounded-full border border-base-200 px-4 py-2 text-sm font-medium transition hover:border-emerald hover:text-emerald lg:block"
          >
            Order Samples
          </Link>
          <Link
            href="/shop"
            className="rounded-full bg-emerald px-4 py-2 text-sm font-semibold text-white shadow-md shadow-emerald/20 transition hover:bg-emerald/90"
          >
            Shop Tiles
          </Link>
          <Suspense fallback={null}>
            <ThemeSwitcher />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
