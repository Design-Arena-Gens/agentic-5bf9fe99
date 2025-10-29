import Link from "next/link";

const footerNav = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Showrooms", href: "/store-locator" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "Installation", href: "/guides/installation" },
      { label: "Maintenance", href: "/guides/maintenance" }
    ]
  },
  {
    title: "Professionals",
    links: [
      { label: "Download Center", href: "/pro" },
      { label: "BIM Library", href: "/pro#bim" },
      { label: "Consultation", href: "/consult" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="border-t border-base-200 bg-white/70 py-12 dark:border-base-700 dark:bg-base-900">
      <div className="container grid gap-10 md:grid-cols-4">
        <div>
          <p className="font-display text-lg">Agentic Tiles</p>
          <p className="mt-3 text-sm text-base-500">
            Intelligent surfaces for future-ready spaces. Persian/English
            support, AR visualizer and guided specification.
          </p>
          <div className="mt-4 flex gap-3 text-xs text-base-400">
            <span>Core Web Vitals 95+</span>
            <span>GDPR ready</span>
            <span>ISO 9001</span>
          </div>
        </div>
        {footerNav.map((column) => (
          <div key={column.title} className="space-y-3">
            <p className="text-sm font-semibold text-base-500">
              {column.title}
            </p>
            <ul className="space-y-2 text-sm text-base-400">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="transition hover:text-emerald"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-base-200 pt-6 text-xs text-base-400 dark:border-base-700">
        <p>© {new Date().getFullYear()} Agentic Tiles — All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
      </div>
    </footer>
  );
}
