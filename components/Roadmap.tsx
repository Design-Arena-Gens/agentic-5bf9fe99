const roadmap = [
  {
    phase: "Phase 0",
    duration: "1 week",
    title: "Discovery & Strategy",
    items: [
      "Objectives & personas (Homeowner / Contractor / Architect)",
      "Brand differentiation & positioning",
      "Product portfolio, pricing, samples & installation policies",
      "Benchmarking: Porcelanosa, Marazzi, Tilebar, RAK"
    ]
  },
  {
    phase: "Phase 1",
    duration: "2 weeks",
    title: "Visual Identity & Design System",
    items: [
      "Persian/English typography, slopes and color tokens",
      "Atomic components with light/dark + RTL/LTR",
      "Iconography, textures, gradients, motion language"
    ]
  },
  {
    phase: "Phase 2",
    duration: "1–2 weeks",
    title: "Information Architecture & Wireframes",
    items: [
      "Navigation, mega menu, search, filters, purchase cycle",
      "Sample flows and data-aware quick calculators"
    ]
  },
  {
    phase: "Phase 3",
    duration: "2–3 weeks",
    title: "High-fidelity UI & Prototypes",
    items: [
      "Framer Motion micro-interactions & animation systems",
      "Mobile-first responsive layouts, PWA-ready"
    ]
  },
  {
    phase: "Phase 4",
    duration: "3–6 weeks",
    title: "Development & Integrations",
    items: [
      "Next.js + Headless CMS + Commerce + Search",
      "Unit, interaction & accessibility testing suite"
    ]
  },
  {
    phase: "Phase 5",
    duration: "1–2 weeks",
    title: "Soft Launch & Optimization",
    items: [
      "Core Web Vitals 95+, Lighthouse Ci",
      "A/B testing, personalization, analytics"
    ]
  }
];

export default function Roadmap() {
  return (
    <section className="space-y-8">
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Product Roadmap
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-tight text-base-900 dark:text-white">
          Twelve-week journey from discovery to optimized launch.
        </h2>
        <p className="mt-3 text-base text-base-500">
          Structured phases align teams, budgets and milestones while protecting
          speed and quality. Future backlog includes personalization, loyalty,
          ERP integrations and beyond.
        </p>
      </header>
      <div className="grid gap-4 lg:grid-cols-3">
        {roadmap.map((phase) => (
          <article
            key={phase.title}
            className="flex flex-col gap-3 rounded-3xl border border-base-200 bg-white/70 p-6 shadow-sm transition hover:border-emerald dark:border-base-700 dark:bg-base-900"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-base-400">
              <span>{phase.phase}</span>
              <span>{phase.duration}</span>
            </div>
            <h3 className="text-lg font-semibold text-base-900 dark:text-white">
              {phase.title}
            </h3>
            <ul className="space-y-2 text-sm text-base-500">
              {phase.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="rounded-3xl border border-base-200 bg-base/40 p-8 text-center text-sm text-base-500 backdrop-blur dark:border-base-700">
        Version 2 roadmap: Pro accounts with RFQ, smart personalization, PWA
        room scanning, loyalty, ERP and warehouse syncing.
      </div>
    </section>
  );
}
