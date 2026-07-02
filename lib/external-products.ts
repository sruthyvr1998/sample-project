import { Product } from "@/types/product";

const API_URL = "https://dummyjson.com/products?limit=20";

interface DummyJsonProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  brand?: string;
  stock: number;
  thumbnail: string;
  images: string[];
}

interface DummyJsonResponse {
  products: DummyJsonProduct[];
}

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function toProduct(item: DummyJsonProduct): Product {
  return {
    id: `api-${item.id}`,
    slug: slugify(item.title),
    name: item.title,
    description: item.description,
    price: item.price,
    category: item.category,
    brand: item.brand ?? item.category,
    image: item.thumbnail,
    images: item.images.length > 0 ? item.images : [item.thumbnail],
    inStock: item.stock > 0,
  };
}

export async function getExternalProducts(): Promise<Product[]> {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`);
  }

  const data: DummyJsonResponse = await res.json();
  return data.products.map(toProduct);
}
