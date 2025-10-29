import Image from "next/image";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/cms";
import { projectMetadata } from "@/lib/seo";
import type { Metadata } from "next";

interface ProjectPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params
}: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params.slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return projectMetadata(project);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.slug);
  if (!project) {
    return notFound();
  }

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
          Project
        </p>
        <h1 className="text-3xl font-semibold text-base-900 dark:text-white">
          {project.title}
        </h1>
        <p className="text-sm text-base-500">{project.summary}</p>
      </header>
      <div className="relative h-[420px] w-full overflow-hidden rounded-[2.5rem] border border-base-200 shadow-lg dark:border-base-700">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>
      <section className="grid gap-6 md:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-base-200 bg-white/70 p-6 text-sm text-base-500 dark:border-base-700 dark:bg-base-900">
          <h2 className="text-lg font-semibold text-base-900 dark:text-white">
            Material detail
          </h2>
          <p className="mt-3">
            Each space deploys tiles from the {project.details.find((d) => d.label === "Collection")?.value} collection with matching skirting and transition profiles.
          </p>
        </div>
        <aside className="space-y-4">
          <div className="rounded-3xl border border-base-200 bg-base/40 p-5 text-sm text-base-500 dark:border-base-700">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-base-400">
              Spaces
            </h3>
            <ul className="mt-2 space-y-2">
              {project.spaces.map((space) => (
                <li key={space} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-emerald" />
                  <span>{space}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-base-200 bg-base/40 p-5 text-sm text-base-500 dark:border-base-700">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-base-400">
              Project data
            </h3>
            <dl className="mt-3 space-y-2">
              {project.details.map((detail) => (
                <div key={detail.label} className="flex items-center justify-between">
                  <dt className="text-base-400">{detail.label}</dt>
                  <dd className="font-semibold text-base-900 dark:text-white">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </section>
    </div>
  );
}
