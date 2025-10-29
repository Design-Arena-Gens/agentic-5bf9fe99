import type { Metadata } from "next";
import type { Guide, Product, Project } from "./types";

const defaultTitle = "Agentic Tiles | Future-facing surfaces for resilient spaces";
const defaultDescription =
  "Premium porcelain and ceramic tile collections with AR visualization, calculators and guided specifications for architects, designers and residential projects.";

export function defaultMetadata(): Metadata {
  return {
    metadataBase: new URL("https://agentic-5bf9fe99.vercel.app"),
    title: {
      default: defaultTitle,
      template: "%s | Agentic Tiles"
    },
    description: defaultDescription,
    keywords: [
      "floor tiles",
      "porcelain tile",
      "ceramic surfaces",
      "interior design",
      "tile calculator",
      "AR tile visualizer"
    ],
    openGraph: {
      title: defaultTitle,
      description: defaultDescription,
      url: "https://agentic-5bf9fe99.vercel.app",
      siteName: "Agentic Tiles",
      type: "website",
      locale: "en_US"
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: defaultDescription
    },
    alternates: {
      canonical: "/"
    }
  };
}

export function productMetadata(product: Product): Metadata {
  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.media
        .filter((media) => media.type === "image")
        .map((media) => ({
          url: media.src,
          alt: media.alt
        }))
    }
  };
}

export function projectMetadata(project: Project): Metadata {
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.heroImage, alt: project.title }]
    }
  };
}

export function guideMetadata(guide: Guide): Metadata {
  return {
    title: guide.seo.title,
    description: guide.seo.description,
    openGraph: {
      title: guide.seo.title,
      description: guide.seo.description
    }
  };
}
