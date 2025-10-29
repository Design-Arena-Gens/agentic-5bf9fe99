"use client";

import { Product } from "@/lib/types";
import { useMemo, useState } from "react";
import { XIcon, CheckIcon } from "./icons";

interface CompareDrawerProps {
  products: Product[];
}

export default function CompareDrawer({ products }: CompareDrawerProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const selections = useMemo(
    () => products.filter((product) => selected.includes(product.handle)),
    [products, selected]
  );

  const toggle = (handle: string) => {
    setSelected((prev) =>
      prev.includes(handle)
        ? prev.filter((item) => item !== handle)
        : [...prev, handle]
    );
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full border border-emerald/40 px-4 py-2 text-sm font-semibold text-emerald transition hover:border-emerald hover:bg-emerald/10"
      >
        Compare ({selected.length})
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur">
          <div className="h-full w-full max-w-xl overflow-y-auto rounded-l-3xl border border-base-200 bg-white shadow-2xl dark:border-base-800 dark:bg-base-900">
            <div className="flex items-center justify-between border-b border-base-200 px-6 py-4 dark:border-base-800">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-base-400">
                  Comparison
                </p>
                <button
                  type="button"
                  className="sr-only"
                  onClick={() => setOpen(false)}
                >
                  Close comparison
                </button>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-base-200 p-2 transition hover:border-emerald"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              <header>
                <h3 className="text-lg font-semibold text-base-900 dark:text-white">
                  Compare products
                </h3>
                <p className="text-sm text-base-500">
                  Add up to four tiles to compare technical specifications
                  before ordering.
                </p>
              </header>
              <div className="space-y-3">
                {products.map((product) => {
                  const checked = selected.includes(product.handle);
                  return (
                    <label
                      key={product.handle}
                      className="flex items-center justify-between rounded-2xl border border-base-200 bg-white/60 p-4 text-sm text-base-500 dark:border-base-700 dark:bg-base-900"
                    >
                      <div>
                        <p className="font-semibold text-base-900 dark:text-white">
                          {product.title}
                        </p>
                        <span className="text-xs text-base-400">
                          Slip {product.slipRating} · {product.specs["Wear Rating (PEI)"]}
                        </span>
                      </div>
                      <span className="relative inline-flex h-5 w-5 items-center justify-center rounded border border-base-300 bg-white text-emerald shadow-sm">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggle(product.handle)}
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                        {checked ? <CheckIcon className="h-3.5 w-3.5" /> : null}
                      </span>
                    </label>
                  );
                })}
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-[640px] w-full border-separate border-spacing-x-4 border-spacing-y-3 text-sm text-base-500">
                  <thead>
                    <tr className="text-xs uppercase tracking-[0.2em] text-base-400">
                      <th className="text-left">Spec</th>
                      {selections.map((product) => (
                        <th key={product.handle} className="text-left">
                          {product.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {["Size (cm)", "Thickness", "Slip Rating", "Wear Rating (PEI)", "Water Absorption"].map(
                      (key) => (
                        <tr key={key}>
                          <td className="font-semibold text-base-500">{key}</td>
                          {selections.map((product) => (
                            <td key={product.handle + key}>
                              {String(product.specs[key] ?? "—")}
                            </td>
                          ))}
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
