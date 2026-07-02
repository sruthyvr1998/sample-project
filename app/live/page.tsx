import { getExternalProducts } from "@/lib/external-products";
import ProductGrid from "@/components/ProductGrid";

export const metadata = {
  title: "Live Products",
};

export default async function LiveProductsPage() {
  const products = await getExternalProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="mb-1 text-2xl font-bold text-neutral-900">Live Products</h1>
      <p className="mb-6 text-sm text-neutral-500">
        Fetched at request time from dummyjson.com/products.
      </p>
      <ProductGrid products={products} />
    </div>
  );
}
