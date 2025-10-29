const features = [
  {
    title: "Vision Search",
    description:
      "Drag-and-drop a room photo to surface matching tiles via Algolia Vision and similarity scoring."
  },
  {
    title: "AR Visualizer",
    description:
      "WebXR + RoomPlan integration to replace flooring in real-time on mobile and desktop."
  },
  {
    title: "Pattern Configurator",
    description:
      "Switch between herringbone, chevron, grid and offset to auto-adjust waste factors."
  },
  {
    title: "Smart Consultation",
    description:
      "Schedule video calls or chat with a selection assistant tuned to room, budget and style."
  },
  {
    title: "Linkable Filters",
    description:
      "Persisted query params so designers can share curated lists with clients instantly."
  },
  {
    title: "Specialized Content",
    description:
      "Editorial deep dives into anti-slip ratings, PEI standards and maintenance playbooks."
  }
];

export default function FeatureHighlights() {
  return (
    <section className="space-y-6 rounded-[3rem] border border-base-200 bg-gradient-to-br from-base/40 via-white to-emerald/10 p-10 shadow-xl dark:border-base-700 dark:from-base-900 dark:via-base-900">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          User experience
        </p>
        <h2 className="font-display text-3xl tracking-tight text-base-900 dark:text-white">
          Built for homeowners, contractors and architects with immersive
          tooling.
        </h2>
        <p className="text-base text-base-500">
          Every module has offline-ready fallbacks, accessibility baked in and
          full telemetry to iterate with confidence.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-3xl border border-base-200 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald hover:shadow-xl dark:border-base-800 dark:bg-base-900"
          >
            <h3 className="text-lg font-semibold text-base-900 dark:text-white">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm text-base-500">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
