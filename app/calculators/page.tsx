import Calculator from "@/components/Calculator";
import PatternConfigurator from "@/components/PatternConfigurator";

export default function CalculatorsPage() {
  return (
    <div className="space-y-10">
      <header className="rounded-3xl border border-base-200 bg-white/70 p-8 shadow-sm dark:border-base-700 dark:bg-base-900">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Calculators
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-base-900 dark:text-white">
          Estimate coverage, cost and timelines with confidence.
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-base-500">
          Input room dimensions, set waste factors per pattern and download
          quick-share PDFs for installers and clients. Offline-ready PWA version
          keeps projects accessible onsite.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Calculator defaultCoverage={1.44} pricePerM2={96} />
        <PatternConfigurator />
      </div>
    </div>
  );
}
