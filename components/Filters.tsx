"use client";

import { filters } from "@/lib/data";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import clsx from "clsx";

type FilterKey = keyof typeof filters;

export default function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const active = useMemo(() => {
    const params: Record<string, string[]> = {};
    searchParams.forEach((value, key) => {
      params[key] = value.split(",");
    });
    return params;
  }, [searchParams]);

  const toggleFilter = useCallback(
    (key: FilterKey, option: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const currentValues = new Set(
        params.get(key)?.split(",").filter(Boolean) ?? []
      );

      if (currentValues.has(option)) {
        currentValues.delete(option);
      } else {
        currentValues.add(option);
      }

      if (currentValues.size) {
        params.set(key, Array.from(currentValues).join(","));
      } else {
        params.delete(key);
      }

      router.replace(`/shop?${params.toString()}`);
    },
    [router, searchParams]
  );

  const clearFilter = useCallback(
    (key: FilterKey) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete(key);
      router.replace(`/shop?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <aside className="space-y-8 rounded-3xl border border-base-200 bg-white/60 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
      <header>
        <h3 className="font-semibold text-base-900 dark:text-white">Filters</h3>
        <p className="text-xs text-base-400">
          Refine by finish, slip resistance, price and more. Filters persist in
          the URL for quick sharing.
        </p>
      </header>
      <div className="space-y-6">
        {(Object.keys(filters) as FilterKey[]).map((key) => (
          <section key={key} className="rounded-2xl bg-base/40 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-semibold capitalize text-base-500">
                {key.replace(/([A-Z])/g, " $1")}
              </h4>
              {active[key]?.length ? (
                <button
                  type="button"
                  className="text-xs text-emerald"
                  onClick={() => clearFilter(key)}
                >
                  Clear
                </button>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              {filters[key].map((option) => {
                const isActive = active[key]?.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => toggleFilter(key, option)}
                    className={clsx(
                      "rounded-full border px-3 py-1 text-xs transition",
                      isActive
                        ? "border-emerald bg-emerald/10 text-emerald"
                        : "border-transparent bg-white/70 text-base-500 dark:bg-base-800"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </aside>
  );
}
