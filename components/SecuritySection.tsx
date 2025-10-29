const items = [
  "Strict CSP with nonce-based policies, Subresource Integrity and HTTPS enforcement",
  "Rate limiting with hCaptcha-protected forms and audit logging",
  "Minimal cookies, transparent personalization, GDPR and regional compliance",
  "Automated dependency scanning and runtime monitoring"
];

export default function SecuritySection() {
  return (
    <section className="rounded-[3rem] border border-base-200 bg-white/80 p-10 shadow-sm dark:border-base-700 dark:bg-base-900">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Security &amp; Privacy
        </p>
        <h2 className="font-display text-3xl tracking-tight text-base-900 dark:text-white">
          Privacy-first architecture to protect customer trust.
        </h2>
      </header>
      <ul className="mt-6 space-y-3 text-sm text-base-500">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-base-200 bg-base/40 p-5 dark:border-base-700"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
