"use client";

import { useState } from "react";
import clsx from "clsx";

const patterns = [
  {
    name: "Herringbone",
    wasteFactor: 18
  },
  {
    name: "Chevron",
    wasteFactor: 15
  },
  {
    name: "Grid",
    wasteFactor: 8
  },
  {
    name: "One-third Offset",
    wasteFactor: 12
  }
];

export default function PatternConfigurator() {
  const [active, setActive] = useState(patterns[0]);

  return (
    <div className="space-y-4 rounded-3xl border border-base-200 bg-white/70 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
      <header>
        <h3 className="text-lg font-semibold text-base-900 dark:text-white">
          Pattern configurator
        </h3>
        <p className="text-sm text-base-500">
          Preview waste factors and carton recommendations for the most popular
          layouts.
        </p>
      </header>
      <div className="flex flex-wrap gap-3">
        {patterns.map((pattern) => (
          <button
            key={pattern.name}
            type="button"
            className={clsx(
              "rounded-full border px-4 py-2 text-sm transition",
              active.name === pattern.name
                ? "border-emerald bg-emerald/10 text-emerald"
                : "border-transparent bg-base/40 text-base-500 hover:border-emerald"
            )}
            onClick={() => setActive(pattern)}
          >
            {pattern.name}
          </button>
        ))}
      </div>
      <div className="grid gap-4 rounded-2xl bg-base/40 p-5 text-sm text-base-500 dark:bg-base-800/40">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-base-400">
            Waste allowance
          </p>
          <p className="text-lg font-semibold text-base-900 dark:text-white">
            {active.wasteFactor}%
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-base-400">
            Order tip
          </p>
          <p>
            Add +{active.wasteFactor - 10}% extra cartons beyond the calculator
            results to accommodate {active.name.toLowerCase()} cuts.
          </p>
        </div>
        <button
          type="button"
          className="rounded-2xl border border-base-200 px-4 py-3 text-sm font-semibold text-base-500 transition hover:border-emerald hover:text-emerald"
        >
          Download layout PDF
        </button>
      </div>
    </div>
  );
}
