export type Locale = "en" | "fa";

export interface NavigationItem {
  label: string;
  href: string;
  description?: string;
  highlights?: Array<{
    title: string;
    image: string;
    href: string;
  }>;
}

export interface ProductVariant {
  id: string;
  label: string;
  color?: string;
  finish?: string;
  size?: string;
  price: number;
  inStock: boolean;
  sampleAvailable: boolean;
}

export interface Product {
  handle: string;
  title: string;
  description: string;
  heroMedia: string;
  media: Array<{
    type: "image" | "video" | "model";
    src: string;
    alt: string;
  }>;
  variants: ProductVariant[];
  specs: Record<string, string | number>;
  badges?: string[];
  collection: string;
  price: number;
  rating: number;
  reviewsCount: number;
  finish: string[];
  size: string[];
  color: string[];
  material: string[];
  slipRating: string;
}

export interface Collection {
  slug: string;
  title: string;
  summary: string;
  moodboard: string;
  video?: string;
  inspiration: string[];
  styles: string[];
  heroMedia: string;
  description: string;
}

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  category: string;
  readingTime: string;
  seo: {
    title: string;
    description: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  heroImage: string;
  spaces: string[];
  palette: string[];
  details: Array<{ label: string; value: string }>;
}
