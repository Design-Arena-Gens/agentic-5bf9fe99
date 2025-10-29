import Image from "next/image";
import { getCollection } from "@/lib/cms";
import { notFound } from "next/navigation";
import { getRelatedProducts } from "@/lib/commerce";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";

interface CollectionPageProps {
  params: { collection: string };
}

export async function generateMetadata({ params }: CollectionPageProps) {
  const collection = await getCollection(params.collection);
  if (!collection) {
    return {
      title: "Collection not found"
    };
  }
  return {
    title: `${collection.title} Collection`,
    description: collection.summary
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const collection = await getCollection(params.collection);
  if (!collection) {
    return notFound();
  }
  const products = await getRelatedProducts(collection.title);

  return (
    <div className="space-y-12">
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">
            Collection
          </p>
          <h1 className="text-4xl font-semibold text-base-900 dark:text-white">
            {collection.title}
          </h1>
          <p className="text-base text-base-500">{collection.summary}</p>
          <p className="text-sm text-base-500">{collection.description}</p>
          <div className="flex flex-wrap gap-3">
            {collection.styles.map((style) => (
              <span
                key={style}
                className="rounded-full bg-base/40 px-4 py-2 text-xs text-base-400"
              >
                {style}
              </span>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-base-200">
          <Image
            src={collection.heroMedia}
            alt={collection.title}
            width={900}
            height={600}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 right-4 rounded-full bg-white/85 px-4 py-2 text-xs text-base-500 shadow">
            Moodboard + colorway
          </div>
        </div>
      </section>

      <section>
        <SectionTitle
          eyebrow="Inspiration"
          title="Projects and finishes"
          description="Preview the collection across hospitality, residential and outdoor spaces."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {collection.inspiration.map((url) => (
            <div
              key={url}
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-base-200 shadow-sm dark:border-base-700"
            >
              <Image
                src={url}
                alt={`${collection.title} inspiration`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="Products"
          title="Tiles inside this collection"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
