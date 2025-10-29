import { getGuide } from "@/lib/cms";
import { guideMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface GuidePageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params
}: GuidePageProps): Promise<Metadata> {
  const guide = await getGuide(params.slug);
  if (!guide) {
    return { title: "Guide not found" };
  }
  return guideMetadata(guide);
}

export default async function GuidePage({ params }: GuidePageProps) {
  const guide = await getGuide(params.slug);
  if (!guide) {
    return notFound();
  }

  return (
    <article className="prose prose-neutral max-w-3xl dark:prose-invert">
      <h1>{guide.title}</h1>
      <p className="text-sm text-base-400">
        {guide.category} · {guide.readingTime}
      </p>
      <div
        dangerouslySetInnerHTML={{ __html: guide.contentHtml }}
        className="prose prose-neutral dark:prose-invert"
      />
    </article>
  );
}
