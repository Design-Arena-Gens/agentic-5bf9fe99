"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface SortSelectProps {
  defaultValue: string;
}

export default function SortSelect({ defaultValue }: SortSelectProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <select
      defaultValue={defaultValue}
      className="rounded-full border border-base-200 bg-white px-4 py-2 text-sm text-base-500 focus:border-emerald focus:outline-none dark:border-base-700 dark:bg-base-900"
      onChange={(event) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("sort", event.target.value);
        router.replace(`/shop?${params.toString()}`, { scroll: false });
      }}
    >
      <option value="bestseller">Best seller</option>
      <option value="new">New</option>
      <option value="priceAsc">Price ↑</option>
      <option value="priceDesc">Price ↓</option>
      <option value="resistance">Resistance</option>
    </select>
  );
}
