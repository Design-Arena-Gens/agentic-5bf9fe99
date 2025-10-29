import type { Product } from "./types";
import { products } from "./data";

interface SearchParams {
  query?: string;
  filters?: Record<string, string[]>;
  sort?: "bestseller" | "new" | "priceAsc" | "priceDesc" | "resistance";
}

export async function searchProducts({
  query,
  filters,
  sort = "bestseller"
}: SearchParams): Promise<Product[]> {
  let result = products;

  if (query) {
    const normalized = query.toLowerCase();
    result = result.filter(
      (product) =>
        product.title.toLowerCase().includes(normalized) ||
        product.description.toLowerCase().includes(normalized) ||
        product.collection.toLowerCase().includes(normalized)
    );
  }

  if (filters) {
    result = result.filter((product) =>
      Object.entries(filters).every(([key, values]) => {
        if (!values.length) return true;
        const valueSet = new Set(values);
        switch (key) {
          case "finish":
            return product.finish.some((finish) => valueSet.has(finish));
          case "size":
            return product.size.some((size) => valueSet.has(size));
          case "color":
            return product.color.some((shade) => valueSet.has(shade));
          case "material":
            return product.material.some((material) => valueSet.has(material));
          case "slipRating":
            return valueSet.has(product.slipRating);
          default:
            return true;
        }
      })
    );
  }

  switch (sort) {
    case "priceAsc": {
      result = [...result].sort((a, b) => a.price - b.price);
      break;
    }
    case "priceDesc": {
      result = [...result].sort((a, b) => b.price - a.price);
      break;
    }
    case "resistance": {
      result = [...result].sort((a, b) => {
        const getPei = (item: Product) =>
          Number.parseInt(String(item.specs["Wear Rating (PEI)"]).replace(/\D/g, ""), 10) ||
          0;
        return getPei(b) - getPei(a);
      });
      break;
    }
    default: {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }
  }

  return result;
}
