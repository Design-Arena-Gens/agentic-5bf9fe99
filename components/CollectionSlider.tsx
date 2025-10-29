import Link from "next/link";
import Image from "next/image";
import { collections } from "@/lib/data";

export default function CollectionSlider() {
  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-base-900 dark:text-white">
          Best selling collections
        </h3>
        <Link href="/collections" className="text-sm text-emerald">
          View all
        </Link>
      </header>
      <div className="flex gap-4 overflow-x-auto pb-3">
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={`/${collection.slug}`}
            className="group relative flex w-80 flex-col overflow-hidden rounded-[2.5rem] border border-base-200 bg-white/70 shadow-sm transition hover:border-emerald dark:border-base-700 dark:bg-base-900"
          >
            <div className="relative h-48 w-full">
              <Image
                src={collection.heroMedia}
                alt={collection.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-base-400">
                {collection.styles.join(" · ")}
              </p>
              <h4 className="text-lg font-semibold text-base-900 dark:text-white">
                {collection.title}
              </h4>
              <p className="text-sm text-base-500 line-clamp-3">
                {collection.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
