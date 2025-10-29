const seoHighlights = [
  "Core Web Vitals target LCP < 2.5s, CLS < 0.1, INP < 200ms",
  "Server-side rendering with ISR for product routes",
  "Schema coverage: Product, Offer, Review, FAQ, HowTo, Breadcrumb, LocalBusiness",
  "Dynamic titles, meta descriptions, Open Graph, hreflang (fa/en)",
  "AVIF imagery, font preconnect + font-display: swap",
  "PWA with smart caching, offline catalog snapshots"
];

export default function SEOSection() {
  return (
    <section className="rounded-[3rem] border border-base-200 bg-base/40 p-10 shadow-inner backdrop-blur dark:border-base-700">
      <header className="space-y-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          SEO & Performance
        </p>
        <h2 className="font-display text-3xl tracking-tight text-base-900 dark:text-white">
          Engineered to rank globally and ship in milliseconds.
        </h2>
      </header>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {seoHighlights.map((highlight) => (
          <div
            key={highlight}
            className="rounded-2xl border border-base-200 bg-white/70 p-5 text-sm text-base-500 dark:border-base-700 dark:bg-base-900"
          >
            {highlight}
          </div>
        ))}
      </div>
    </section>
  );
}
