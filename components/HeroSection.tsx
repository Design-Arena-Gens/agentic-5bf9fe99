import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[3rem] border border-base-200 bg-white/70 p-10 shadow-[0_40px_140px_rgba(18,18,18,0.12)] dark:bg-base-900">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
            Floor Tiles for 2025
          </span>
          <h1 className="font-display text-4xl tracking-tight text-base-900 md:text-5xl dark:text-white">
            Intelligent floor tiles with AR visualization and instant
            specification.
          </h1>
          <p className="max-w-xl text-base leading-7 text-base-500">
            Explore collections designed for modern homes, hospitality and
            architectural projects. Switch between Persian/English, light/dark,
            LTR/RTL while configuring samples, pricing and installation.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald/30 transition hover:bg-emerald/90"
            >
              See Collections
            </Link>
            <Link
              href="/visualizer"
              className="inline-flex items-center justify-center rounded-full border border-base-200 px-6 py-3 text-sm font-semibold text-base-500 transition hover:border-emerald hover:text-emerald"
            >
              Launch Visualizer
            </Link>
          </div>
          <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.3em] text-base-400">
            <span>WebXR Ready</span>
            <span>95+ Core Web Vitals</span>
            <span>Headless CMS</span>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] transition duration-500 ease-out">
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&q=80"
          >
            <source
              src="https://cdn.coverr.co/videos/coverr-tiles-and-cabinets-5647/1080p.mp4"
              type="video/mp4"
            />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent" />
          <div className="absolute bottom-6 left-6 rounded-2xl bg-white/85 p-4 text-xs text-base-500 shadow-lg backdrop-blur">
            <p className="font-semibold text-base-900">Matte Green Grid Tile</p>
            <p>Slip R11 — Outdoor Ready</p>
          </div>
        </div>
      </div>
    </section>
  );
}
