"use client";

export interface Filters {
  categories: string[];
  brands: string[];
  maxPrice: number;
}

export default function SidebarFilters({
  allCategories,
  allBrands,
  priceBounds,
  filters,
  onChange,
}: {
  allCategories: string[];
  allBrands: string[];
  priceBounds: { min: number; max: number };
  filters: Filters;
  onChange: (filters: Filters) => void;
}) {
  const toggleCategory = (category: string) => {
    const categories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onChange({ ...filters, categories });
  };

  const toggleBrand = (brand: string) => {
    const brands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onChange({ ...filters, brands });
  };

  const resetFilters = () =>
    onChange({ categories: [], brands: [], maxPrice: priceBounds.max });

  return (
    <aside className="flex w-full flex-col gap-6 sm:w-56 sm:shrink-0">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-900">Filters</h2>
        <button
          onClick={resetFilters}
          className="text-xs text-neutral-500 underline hover:text-neutral-900"
        >
          Reset
        </button>
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Category
        </h3>
        <div className="flex flex-col gap-2">
          {allCategories.map((category) => (
            <label key={category} className="flex items-center gap-2 text-sm capitalize text-neutral-700">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => toggleCategory(category)}
                className="h-4 w-4 rounded border-neutral-300"
              />
              {category}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Brand
        </h3>
        <div className="flex flex-col gap-2">
          {allBrands.map((brand) => (
            <label key={brand} className="flex items-center gap-2 text-sm text-neutral-700">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 rounded border-neutral-300"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Max Price: ${filters.maxPrice}
        </h3>
        <input
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-neutral-900"
        />
        <div className="mt-1 flex justify-between text-xs text-neutral-400">
          <span>${priceBounds.min}</span>
          <span>${priceBounds.max}</span>
        </div>
      </div>
    </aside>
  );
}
