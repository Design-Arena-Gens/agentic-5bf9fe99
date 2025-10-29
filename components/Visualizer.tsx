"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/lib/types";

const patterns = ["Herringbone", "Chevron", "Grid", "Offset"];

interface VisualizerProps {
  product: Product;
}

export default function Visualizer({ product }: VisualizerProps) {
  const [pattern, setPattern] = useState(patterns[0]);

  return (
    <div className="space-y-4 rounded-3xl border border-base-200 bg-white/70 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-base-900 dark:text-white">
            Visualizer
          </h3>
          <p className="text-xs text-base-400">
            Replace tiles in your room. Supports WebXR + RoomPlan (iOS).
          </p>
        </div>
        <span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald">
          Beta
        </span>
      </header>
      <div className="flex flex-wrap gap-2">
        {patterns.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setPattern(item)}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              pattern === item
                ? "border-emerald bg-emerald/10 text-emerald"
                : "border-transparent bg-base/40 text-base-500 hover:border-emerald"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-[2rem] border border-base-200 bg-base/40 transition-all duration-500 ease-out">
        <Image
          src={product.heroMedia}
          alt={`${product.title} visualized in ${pattern}`}
          width={800}
          height={620}
          className="h-full w-full object-cover"
        />
        <div className="absolute bottom-4 right-4 rounded-full bg-white/85 px-4 py-2 text-xs font-medium text-base-500 shadow">
          Pattern: {pattern}
        </div>
      </div>
      <button
        type="button"
        className="w-full rounded-2xl bg-emerald px-4 py-3 text-sm font-semibold text-white shadow hover:bg-emerald/90"
      >
        Launch AR Session
      </button>
    </div>
  );
}
