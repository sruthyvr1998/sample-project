"use client";

import { useMemo, useState } from "react";
import { Product } from "@/types/product";
import SidebarFilters, { Filters } from "./SidebarFilters";
import ProductGrid from "./ProductGrid";

export default function ProductListing({
  products,
  categories,
  brands,
  priceBounds,
}: {
  products: Product[];
  categories: string[];
  brands: string[];
  priceBounds: { min: number; max: number };
}) {
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    brands: [],
    maxPrice: priceBounds.max,
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        filters.categories.length === 0 || filters.categories.includes(product.category);
      const matchesBrand =
        filters.brands.length === 0 || filters.brands.includes(product.brand);
      const matchesPrice = product.price <= filters.maxPrice;
      return matchesCategory && matchesBrand && matchesPrice;
    });
  }, [products, filters]);

  return (
    <div className="flex flex-col gap-8 sm:flex-row">
      <SidebarFilters
        allCategories={categories}
        allBrands={brands}
        priceBounds={priceBounds}
        filters={filters}
        onChange={setFilters}
      />

      <div className="flex-1">
        <p className="mb-4 text-sm text-neutral-500">
          {filteredProducts.length} {filteredProducts.length === 1 ? "result" : "results"}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-300 py-20 text-center">
            <p className="text-sm font-medium text-neutral-900">No products found</p>
            <p className="mt-1 text-sm text-neutral-500">
              Try adjusting or resetting your filters.
            </p>
          </div>
        ) : (
          <ProductGrid products={filteredProducts} />
        )}
      </div>
    </div>
  );
}
