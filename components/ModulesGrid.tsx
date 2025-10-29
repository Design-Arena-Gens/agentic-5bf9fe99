const modules = [
  {
    title: "Home",
    items: [
      "Minimal header with mega menu + live search",
      "Video hero with CTA",
      "Shop by look, room, material",
      "Tile area calculator & trust bar"
    ]
  },
  {
    title: "Shop (PLP)",
    items: [
      "Advanced filters with removable tags",
      "Sort by relevance, price, resistance",
      "Product cards with finish switcher, hover zoom, sample badge",
      "Comparison drawer + selection guide banner"
    ]
  },
  {
    title: "Product Page (PDP)",
    items: [
      "4K gallery, video, 360 + AR visualizer",
      "Full technical specs & measurement calculator",
      "Variant, stock, sample order, complementary products",
      "Schema markup for Product + Offer + Review"
    ]
  },
  {
    title: "Collections",
    items: [
      "Moodboard storytelling + short video",
      "Filter by styles, spaces, color",
      "Project gallery with material breakdown"
    ]
  },
  {
    title: "Guides & Calculators",
    items: [
      "Installation/maintenance FAQ with HowTo schema",
      "Measurement, cost, time calculators",
      "Sample ordering + tracking"
    ]
  },
  {
    title: "Pro & Account",
    items: [
      "CAD/BIM downloads, datasheets, B2B programs",
      "User dashboards for orders, addresses, wish lists",
      "Mini cart, checkout, secure payment & invoices"
    ]
  }
];

export default function ModulesGrid() {
  return (
    <section className="space-y-6">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Experience Map
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-tight text-base-900 dark:text-white">
          Home modules to commerce flows, optimized for search and conversion.
        </h2>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {modules.map((module) => (
          <article
            key={module.title}
            className="rounded-3xl border border-base-200 bg-white/70 p-6 shadow-sm transition hover:border-emerald dark:border-base-700 dark:bg-base-900"
          >
            <h3 className="text-lg font-semibold text-base-900 dark:text-white">
              {module.title}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-base-500">
              {module.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-emerald" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
