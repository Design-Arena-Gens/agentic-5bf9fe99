import { products } from "./data";
import type { Product, ProductVariant } from "./types";

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(handle: string): Promise<Product | null> {
  return products.find((product) => product.handle === handle) ?? null;
}

export async function getVariantsForProduct(
  handle: string
): Promise<ProductVariant[]> {
  const product = await getProduct(handle);
  return product?.variants ?? [];
}

export async function getRelatedProducts(
  collection: string,
  excludeHandle?: string
): Promise<Product[]> {
  return products.filter(
    (item) => item.collection === collection && item.handle !== excludeHandle
  );
}
