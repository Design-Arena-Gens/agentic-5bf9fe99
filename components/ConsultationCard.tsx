import Link from "next/link";

export default function ConsultationCard() {
  return (
    <div className="rounded-3xl border border-base-200 bg-gradient-to-br from-white via-base/60 to-emerald/10 p-8 shadow-xl dark:border-base-700 dark:from-base-900 dark:via-base-900 dark:to-emerald/10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
            Design Assistance
          </p>
          <h3 className="text-2xl font-semibold text-base-900 dark:text-white">
            Schedule a tile consultation tailored to your space, budget and
            timeline.
          </h3>
          <p className="text-sm text-base-500">
            Share project context or connect over video. We pre-build a
            selection board, calculate coverage and prepare a quote with
            flexible logistics.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link
            href="/consult"
            className="rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald/30 transition hover:bg-emerald/90"
          >
            Book Consultation
          </Link>
          <Link
            href="/chat"
            className="rounded-full border border-base-200 px-6 py-3 text-sm font-semibold text-base-500 transition hover:border-emerald hover:text-emerald"
          >
            Smart chat assistant
          </Link>
        </div>
      </div>
    </div>
  );
}
