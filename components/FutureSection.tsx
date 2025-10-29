const futureItems = [
  "Pro accounts with volume pricing, RFQ workflow and project dashboards",
  "Smart personalization that adapts to room type, budget and style preferences",
  "PWA mobile app with room scanning and automated estimations",
  "Loyalty tiers, gift cards and referral incentives",
  "ERP, warehouse integration and live order tracking"
];

export default function FutureSection() {
  return (
    <section className="rounded-3xl border border-base-200 bg-gradient-to-br from-emerald/10 via-white to-base/40 p-8 shadow-xl dark:border-base-700 dark:from-emerald/20 dark:via-base-900">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Version 2 roadmap
        </p>
        <h2 className="font-display text-2xl tracking-tight text-base-900 dark:text-white">
          Growth features post-launch.
        </h2>
      </header>
      <ul className="mt-4 space-y-3 text-sm text-base-500">
        {futureItems.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-emerald" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
