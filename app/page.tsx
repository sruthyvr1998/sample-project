import { getAllProducts, getBrands, getCategories, getPriceBounds } from "@/lib/products";
import ProductListing from "@/components/ProductListing";

export default function Home() {
  const products = getAllProducts();
  const categories = getCategories();
  const brands = getBrands();
  const priceBounds = getPriceBounds();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold text-neutral-900">Shop All</h1>
      <ProductListing
        products={products}
        categories={categories}
        brands={brands}
        priceBounds={priceBounds}
      />
    </div>
  );
}
