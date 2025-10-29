const attributes = [
  "Size (cm), thickness, pieces per carton, coverage per carton",
  "Material, finish, edge (rectified), PEI rating, slip rating",
  "Water absorption, application (indoor/outdoor/poolside), underfloor heating compatibility",
  "Color, pattern, collection, brand, country of origin"
];

const searchFeatures = [
  "Faceted filters with counters and query synonyms",
  "Boosting for inventory, margin and bestsellers",
  "Saveable filter sets via URL params + share links",
  "Real-time stock visibility for variants"
];

export default function DataModelSection() {
  return (
    <section className="space-y-6 rounded-3xl border border-base-200 bg-white/70 p-8 shadow-sm dark:border-base-700 dark:bg-base-900">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Data model
        </p>
        <h2 className="font-display text-2xl tracking-tight text-base-900 dark:text-white">
          Structured attributes for precision filtering and personalization.
        </h2>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-base-200 bg-base/40 p-5 text-sm text-base-500 dark:border-base-700">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-base-400">
            Product attributes
          </p>
          <ul className="mt-3 space-y-2">
            {attributes.map((attribute) => (
              <li key={attribute} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald" />
                <span>{attribute}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-base-200 bg-base/40 p-5 text-sm text-base-500 dark:border-base-700">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-base-400">
            Search index
          </p>
          <ul className="mt-3 space-y-2">
            {searchFeatures.map((feature) => (
              <li key={feature} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
