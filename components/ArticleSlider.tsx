import Link from "next/link";
import { guides } from "@/lib/data";

export default function ArticleSlider() {
  return (
    <section className="space-y-6 rounded-3xl border border-base-200 bg-white/70 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
            Guides &amp; Stories
          </p>
          <h3 className="text-lg font-semibold text-base-900 dark:text-white">
            Articles for better decisions
          </h3>
        </div>
        <Link href="/guides" className="text-sm text-emerald">
          View all
        </Link>
      </header>
      <div className="flex gap-4 overflow-x-auto pb-3">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="flex w-72 flex-col gap-3 rounded-2xl border border-base-200 bg-base/40 p-5 text-sm text-base-500 transition hover:border-emerald dark:border-base-700"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-base-400">
              {guide.category}
            </span>
            <span className="font-semibold text-base-900 dark:text-white">
              {guide.title}
            </span>
            <p className="line-clamp-3">{guide.excerpt}</p>
            <span className="text-xs text-base-400">{guide.readingTime}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
