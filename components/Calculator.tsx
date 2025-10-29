"use client";

import { useMemo, useState } from "react";

interface CalculatorProps {
  defaultCoverage: number;
  pricePerM2: number;
}

export default function Calculator({
  defaultCoverage,
  pricePerM2
}: CalculatorProps) {
  const [inputs, setInputs] = useState({
    length: 4,
    width: 3.2,
    waste: 10,
    cartonCoverage: defaultCoverage
  });

  const updateValue = (key: keyof typeof inputs) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = Number.parseFloat(event.target.value);
      if (Number.isNaN(value)) return;
      setInputs((current) => ({ ...current, [key]: value }));
    };

  const { area, recommended, cartons, investment } = useMemo(() => {
    const safeLength = Math.max(inputs.length, 0);
    const safeWidth = Math.max(inputs.width, 0);
    const safeWaste = Math.min(Math.max(inputs.waste, 0), 50);
    const coverage = Math.max(inputs.cartonCoverage, 0.1);
    const area = safeLength * safeWidth;
    const areaWithWaste = area * (1 + safeWaste / 100);
    const cartons = Math.ceil(areaWithWaste / coverage);
    const recommended = areaWithWaste.toFixed(2);
    const investment = cartons * coverage * pricePerM2;
    return {
      area: area.toFixed(2),
      recommended,
      cartons,
      investment: investment.toFixed(0)
    };
  }, [inputs, pricePerM2]);

  return (
    <div className="rounded-3xl border border-base-200 bg-white/70 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-base-900 dark:text-white">
          Tile calculator
        </h3>
        <span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald">
          Quick Calc
        </span>
      </div>
      <p className="mt-2 text-sm text-base-500">
        Estimate required cartons, recommended extra stock and projected cost.
        Save or share results with one click.
      </p>
      <form className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="space-y-1 text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
          Length (m)
          <input
            type="number"
            step="0.1"
            className="w-full rounded-2xl border border-base-200 bg-white px-4 py-3 text-base text-base-500 focus:border-emerald focus:outline-none dark:border-base-700 dark:bg-base-900"
            value={inputs.length}
            onChange={updateValue("length")}
          />
        </label>
        <label className="space-y-1 text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
          Width (m)
          <input
            type="number"
            step="0.1"
            className="w-full rounded-2xl border border-base-200 bg-white px-4 py-3 text-base text-base-500 focus:border-emerald focus:outline-none dark:border-base-700 dark:bg-base-900"
            value={inputs.width}
            onChange={updateValue("width")}
          />
        </label>
        <label className="space-y-1 text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
          Waste (%)
          <input
            type="number"
            step="1"
            className="w-full rounded-2xl border border-base-200 bg-white px-4 py-3 text-base text-base-500 focus:border-emerald focus:outline-none dark:border-base-700 dark:bg-base-900"
            value={inputs.waste}
            onChange={updateValue("waste")}
          />
        </label>
        <label className="space-y-1 text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
          Coverage per carton (m²)
          <input
            type="number"
            step="0.01"
            className="w-full rounded-2xl border border-base-200 bg-white px-4 py-3 text-base text-base-500 focus:border-emerald focus:outline-none dark:border-base-700 dark:bg-base-900"
            value={inputs.cartonCoverage}
            onChange={updateValue("cartonCoverage")}
          />
        </label>
      </form>
      <div className="mt-6 grid gap-4 rounded-2xl bg-base/40 p-4 text-sm text-base-500 dark:bg-base-800/40">
        <div className="flex items-center justify-between">
          <span>Room area</span>
          <span className="font-semibold text-base-900 dark:text-white">
            {area} m²
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Recommended quantity (10% extra)</span>
          <span className="font-semibold text-base-900 dark:text-white">
            {recommended} m²
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Cartons required</span>
          <span className="font-semibold text-base-900 dark:text-white">
            {cartons}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Estimated investment</span>
          <span className="font-semibold text-emerald">
            ${Number(investment).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
