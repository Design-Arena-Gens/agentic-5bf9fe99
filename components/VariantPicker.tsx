"use client";

import { ProductVariant } from "@/lib/types";
import clsx from "clsx";
import { Dispatch, SetStateAction } from "react";

interface VariantPickerProps {
  variants: ProductVariant[];
  activeId: string;
  onChange: Dispatch<SetStateAction<string>>;
}

export default function VariantPicker({
  variants,
  activeId,
  onChange
}: VariantPickerProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-base-500">
        Finish &amp; size options
      </h3>
      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => (
          <button
            key={variant.id}
            type="button"
            onClick={() => onChange(variant.id)}
            className={clsx(
              "rounded-3xl border px-4 py-3 text-sm transition",
              activeId === variant.id
                ? "border-emerald bg-emerald/10 text-emerald"
                : "border-base-200 bg-white/70 text-base-500 hover:border-emerald dark:border-base-700 dark:bg-base-900"
            )}
          >
            <div className="font-semibold">{variant.label}</div>
            <div className="text-xs text-base-400">
              ${variant.price}/m² · {variant.sampleAvailable ? "Sample" : "No sample"}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
