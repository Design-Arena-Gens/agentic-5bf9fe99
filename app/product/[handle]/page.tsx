import { notFound } from "next/navigation";
import { getProduct, getRelatedProducts } from "@/lib/commerce";
import Gallery from "@/components/Gallery";
import Calculator from "@/components/Calculator";
import Visualizer from "@/components/Visualizer";
import { productMetadata } from "@/lib/seo";
import { Metadata } from "next";
import ProductCardCompact from "./ProductCardCompact";
import VariantPickerWrapper from "./VariantPickerWrapper";

interface ProductPageProps {
  params: { handle: string };
}

export async function generateMetadata({
  params
}: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params.handle);
  if (!product) {
    return { title: "Product not found" };
  }
  return productMetadata(product);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.handle);
  if (!product) {
    return notFound();
  }
  const related = await getRelatedProducts(product.collection, product.handle);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.media
      .filter((media) => media.type === "image")
      .map((media) => media.src),
    sku: product.handle,
    brand: {
      "@type": "Brand",
      name: "Agentic Tiles"
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      highPrice: product.price,
      lowPrice: product.price,
      availability: "https://schema.org/InStock",
      url: `https://agentic-5bf9fe99.vercel.app/product/${product.handle}`
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewsCount
    }
  };

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Gallery product={product} />
        <div className="space-y-6 rounded-3xl border border-base-200 bg-white/70 p-6 shadow-sm dark:border-base-700 dark:bg-base-900">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald">
              {product.collection}
            </p>
            <h1 className="text-3xl font-semibold text-base-900 dark:text-white">
              {product.title}
            </h1>
            <p className="text-sm text-base-500">{product.description}</p>
            <div className="flex items-center gap-3 text-sm text-base-500">
              <span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-semibold text-emerald">
                {product.rating.toFixed(1)} ({product.reviewsCount} reviews)
              </span>
              <span className="text-base-400">Slip {product.slipRating}</span>
            </div>
          </div>
          <VariantPickerWrapper handle={product.handle} />
          <div className="rounded-2xl bg-base/40 p-4 text-sm text-base-500 dark:bg-base-800/40">
            <p className="font-semibold text-base-900 dark:text-white">
              Technical specifications
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-xs text-base-400">
              {Object.entries(product.specs).map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col rounded-xl border border-base-200 bg-white/70 p-3 dark:border-base-700 dark:bg-base-900"
                >
                  <dt className="uppercase tracking-[0.2em]">{label}</dt>
                  <dd className="text-base-500">{String(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Calculator
            defaultCoverage={
              Number(product.specs["Coverage / Carton"]) || 1.44
            }
            pricePerM2={product.price}
          />
          <Visualizer product={product} />
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-base-900 dark:text-white">
          Complementary products
        </h2>
        <p className="text-sm text-base-500">
          Selected from the same collection to complete installation kits.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <ProductCardCompact key={item.handle} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
