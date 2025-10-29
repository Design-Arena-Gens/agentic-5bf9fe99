const assets = [
  "4K close-ups and ambient photography for product and lifestyle shots",
  "6–8 second looping videos for heroes and collection reveals",
  "glTF / USDZ models for AR and 3D placement tools",
  "PDF and BIM datasheets for professional downloads",
  "Articles on slip resistance, pattern guides and maintenance routines"
];

export default function AssetsSection() {
  return (
    <section className="space-y-4 rounded-3xl border border-base-200 bg-base/40 p-8 backdrop-blur dark:border-base-700">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Visual content
        </p>
        <h2 className="font-display text-2xl tracking-tight text-base-900 dark:text-white">
          Asset production blueprint for a tactile digital experience.
        </h2>
      </header>
      <ul className="grid gap-3 text-sm text-base-500 md:grid-cols-2">
        {assets.map((asset) => (
          <li
            key={asset}
            className="rounded-2xl border border-base-200 bg-white/70 p-4 dark:border-base-700 dark:bg-base-900"
          >
            {asset}
          </li>
        ))}
      </ul>
    </section>
  );
}
