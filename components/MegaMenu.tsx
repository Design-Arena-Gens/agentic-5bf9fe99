import Link from "next/link";
import { NavigationItem } from "@/lib/types";
import { ChevronDownIcon } from "./icons";

interface MegaMenuProps {
  item: NavigationItem;
}

export default function MegaMenu({ item }: MegaMenuProps) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 text-sm font-medium text-base-500 transition hover:text-emerald focus:outline-none"
      >
        {item.label}
        <ChevronDownIcon className="h-4 w-4 transition group-hover:rotate-180" />
      </button>
      <div className="invisible absolute left-1/2 top-10 w-[480px] -translate-x-1/2 rounded-3xl border border-base-200 bg-white p-6 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 dark:border-base-700 dark:bg-base-900">
        <p className="mb-4 text-sm text-base-500">{item.description}</p>
        <div className="grid grid-cols-2 gap-4">
          {item.highlights?.map((highlight) => (
            <Link
              key={highlight.title}
              href={highlight.href}
              className="group/entry overflow-hidden rounded-2xl border border-base-200 bg-base/60 transition hover:border-emerald dark:border-base-700"
            >
              <div
                className="relative h-32 w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${highlight.image})` }}
                aria-hidden
              />
              <div className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-base-900 dark:text-white">
                    {highlight.title}
                  </p>
                  <span className="text-xs text-emerald/80">See collection</span>
                </div>
                <span className="text-emerald">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
