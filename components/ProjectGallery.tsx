import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/data";

export default function ProjectGallery() {
  return (
    <section className="rounded-[3rem] border border-base-200 bg-white/70 p-8 shadow-sm dark:border-base-700 dark:bg-base-900">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
            Project stories
          </p>
          <h3 className="text-2xl font-semibold text-base-900 dark:text-white">
            Real spaces featuring Agentic Tiles
          </h3>
        </div>
        <Link href="/projects" className="text-sm text-emerald">
          Explore projects
        </Link>
      </header>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group overflow-hidden rounded-3xl border border-base-200 bg-base/40 transition hover:border-emerald dark:border-base-700 dark:bg-base-900"
          >
            <div className="relative h-56 w-full">
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent" />
              <div className="absolute bottom-4 left-4 flex gap-2">
                {project.palette.map((color) => (
                  <span
                    key={color}
                    className="h-6 w-6 rounded-full border border-white/30"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2 p-6 text-sm text-base-500">
              <h4 className="text-lg font-semibold text-base-900 dark:text-white">
                {project.title}
              </h4>
              <p className="line-clamp-3">{project.summary}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-base-400">
                {project.spaces.join(" · ")}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
