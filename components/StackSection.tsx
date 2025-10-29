const stack = [
  {
    category: "Frontend",
    items: [
      "Next.js 15 App Router, React Server Components, Server Actions",
      "TypeScript, Tailwind CSS with RTL plugin, container queries, subgrid",
      "Next/Image with AVIF/WebP, blur-up placeholders"
    ]
  },
  {
    category: "CMS & Commerce",
    items: [
      "Sanity or Contentful for product, collection, guide schemas",
      "Headless Shopify Storefront API or Medusa/Saleor",
      "Payments via Stripe / PayPal, Persian gateways (Zarinpal / IDPay)"
    ]
  },
  {
    category: "Search & Media",
    items: [
      "Algolia or Meilisearch for instant, faceted search with synonyms",
      "Cloudinary or Imgix for responsive assets and DAM workflows"
    ]
  },
  {
    category: "Deployment & Analytics",
    items: [
      "Vercel edge network, Edge Functions for personalization",
      "Plausible or PostHog analytics, Vercel Experiments for A/B"
    ]
  },
  {
    category: "Testing & Quality",
    items: [
      "Playwright E2E, Vitest/Jest unit tests, Axe accessibility checks",
      "Lighthouse CI for performance tracking"
    ]
  }
];

export default function StackSection() {
  return (
    <section className="space-y-4">
      <header className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Tech Stack
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-tight text-base-900 dark:text-white">
          Scalable foundation with edge performance and best-in-class tooling.
        </h2>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {stack.map((group) => (
          <article
            key={group.category}
            className="rounded-3xl border border-base-200 bg-white/70 p-6 shadow-sm transition hover:border-emerald dark:border-base-700 dark:bg-base-900"
          >
            <h3 className="text-lg font-semibold text-base-900 dark:text-white">
              {group.category}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-base-500">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2">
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
