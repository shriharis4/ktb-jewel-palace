"use client";

import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Filter, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, OCCASIONS, PURITY_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Product {
  name: string;
  slug: string;
  image: string;
  category: string;
  categoryLabel: string;
  weight?: string;
  purity?: string;
  occasions?: string[];
  isNew?: boolean;
}

interface CollectionsGridProps {
  products: Product[];
}

export default function CollectionsGrid({ products }: CollectionsGridProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [showFilters, setShowFilters] = useState(false);

  // Read filters from URL
  const activeCategory = searchParams.get("category") || "";
  const activeOccasion = searchParams.get("occasion") || "";
  const activePurity = searchParams.get("purity") || "";
  const sortBy = searchParams.get("sort") || "newest";

  // Update URL params
  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/collections?${params.toString()}`, { scroll: false });
  };

  const clearFilters = () => {
    router.push("/collections", { scroll: false });
  };

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory) {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (activeOccasion) {
      result = result.filter((p) => p.occasions?.includes(activeOccasion));
    }
    if (activePurity) {
      result = result.filter((p) => p.purity === activePurity);
    }

    // Sort
    if (sortBy === "newest") {
      result = result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortBy === "name") {
      result = result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, activeCategory, activeOccasion, activePurity, sortBy]);

  const hasActiveFilters = activeCategory || activeOccasion || activePurity;

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex items-center justify-between mb-4 sm:mb-6 gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 border border-warm-gray-200 rounded-lg text-xs sm:text-sm font-medium text-warm-gray-700 hover:bg-warm-gray-50 transition-colors"
          >
            <Filter size={14} />
            Filters
            {hasActiveFilters && (
              <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
            )}
          </button>
          <p className="text-xs sm:text-sm text-warm-gray-500">
            {filteredProducts.length} piece{filteredProducts.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => updateFilter("sort", e.target.value)}
          className="px-2.5 py-1.5 sm:px-3 sm:py-2 border border-warm-gray-200 rounded-lg text-xs sm:text-sm bg-white text-warm-gray-700 focus:ring-2 focus:ring-gold-300 outline-none"
        >
          <option value="newest">Newest First</option>
          <option value="name">A to Z</option>
        </select>
      </div>

      <div className="flex gap-4 sm:gap-6">
        {/* Sidebar Filters (Desktop always, Mobile toggle) */}
        <aside
          className={cn(
            "shrink-0 w-full lg:w-56",
            showFilters ? "fixed inset-0 z-50 bg-white p-6 overflow-y-auto lg:relative lg:inset-auto lg:z-auto lg:p-0 lg:bg-transparent" : "hidden lg:block"
          )}
        >
          {/* Mobile close */}
          <div className="flex items-center justify-between mb-4 lg:hidden">
            <h3 className="text-lg font-semibold">Filters</h3>
            <button onClick={() => setShowFilters(false)}>
              <X size={20} />
            </button>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="mb-4 text-xs text-gold-700 hover:underline font-medium"
            >
              Clear all filters
            </button>
          )}

          {/* Category Filter */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-warm-gray-500 mb-3">
              Category
            </h4>
            <div className="space-y-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => updateFilter("category", activeCategory === cat.slug ? "" : cat.slug)}
                  className={cn(
                    "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    activeCategory === cat.slug
                      ? "bg-gold-100 text-gold-800 font-medium"
                      : "text-warm-gray-600 hover:bg-warm-gray-50"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Occasion Filter */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-warm-gray-500 mb-3">
              Occasion
            </h4>
            <div className="space-y-2">
              {OCCASIONS.map((occ) => (
                <button
                  key={occ.slug}
                  onClick={() => updateFilter("occasion", activeOccasion === occ.slug ? "" : occ.slug)}
                  className={cn(
                    "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    activeOccasion === occ.slug
                      ? "bg-gold-100 text-gold-800 font-medium"
                      : "text-warm-gray-600 hover:bg-warm-gray-50"
                  )}
                >
                  {occ.name}
                </button>
              ))}
            </div>
          </div>

          {/* Purity Filter */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-warm-gray-500 mb-3">
              Purity
            </h4>
            <div className="space-y-2">
              {PURITY_OPTIONS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => updateFilter("purity", activePurity === p.value ? "" : p.value)}
                  className={cn(
                    "block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    activePurity === p.value
                      ? "bg-gold-100 text-gold-800 font-medium"
                      : "text-warm-gray-600 hover:bg-warm-gray-50"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile apply button */}
          <button
            onClick={() => setShowFilters(false)}
            className="lg:hidden w-full py-3 bg-gold-600 text-white rounded-lg font-medium text-sm mt-4"
          >
            Show {filteredProducts.length} Results
          </button>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-warm-gray-500 text-lg mb-2">No products found</p>
              <p className="text-warm-gray-400 text-sm mb-4">Try adjusting your filters</p>
              <button
                onClick={clearFilters}
                className="px-4 py-2 bg-gold-100 text-gold-700 rounded-lg text-sm font-medium hover:bg-gold-200 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.slug}
                  name={product.name}
                  slug={product.slug}
                  image={product.image}
                  category={product.categoryLabel}
                  weight={product.weight}
                  purity={product.purity}
                  isNew={product.isNew}
                  isEnquireOnly={true}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
