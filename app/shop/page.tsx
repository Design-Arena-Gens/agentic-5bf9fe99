import Filters from "@/components/Filters";
import ProductCard from "@/components/ProductCard";
import CompareDrawer from "@/components/CompareDrawer";
import SortSelect from "@/components/SortSelect";
import { searchProducts } from "@/lib/search";
import { products as defaultProducts } from "@/lib/data";

interface ShopPageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

function parseSearchParams(searchParams: ShopPageProps["searchParams"]) {
  const filters: Record<string, string[]> = {};
  let sort: "bestseller" | "new" | "priceAsc" | "priceDesc" | "resistance" =
    "bestseller";
  let query: string | undefined;

  Object.entries(searchParams).forEach(([key, value]) => {
    if (!value) return;
    if (key === "sort") {
      if (
        value === "bestseller" ||
        value === "new" ||
        value === "priceAsc" ||
        value === "priceDesc" ||
        value === "resistance"
      ) {
        sort = value;
      }
      return;
    }
    if (key === "q") {
      query = Array.isArray(value) ? value[0] : value;
      return;
    }
    const normalized = Array.isArray(value) ? value : value.split(",");
    filters[key] = normalized.filter(Boolean);
  });

  return { filters, sort, query };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { filters, sort, query } = parseSearchParams(searchParams);
  const items = await searchProducts({ filters, sort, query });

  return (
    <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)]">
      <Filters />
      <div className="space-y-6">
        <header className="rounded-3xl border border-base-200 bg-white/80 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-base-900 dark:text-white">
                Shop tiles
              </h1>
              <p className="text-sm text-base-500">
                {items.length} products • Filters stay synced via shareable
                URLs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-base-400">
              <span>Sort</span>
              <SortSelect defaultValue={sort} />
            </div>
          </div>
        </header>
        <div className="grid gap-4 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
        <div className="flex justify-end">
          <CompareDrawer products={defaultProducts} />
        </div>
      </div>
    </div>
  );
}
