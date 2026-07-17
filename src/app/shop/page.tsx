'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, Grid2X2, Grid3X3, X, RotateCcw } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/utils/formatCurrency';

const Grid4: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <rect width="3" height="3" x="3" y="3" rx="0.5" />
    <rect width="3" height="3" x="8" y="3" rx="0.5" />
    <rect width="3" height="3" x="13" y="3" rx="0.5" />
    <rect width="3" height="3" x="18" y="3" rx="0.5" />
    <rect width="3" height="3" x="3" y="8" rx="0.5" />
    <rect width="3" height="3" x="8" y="8" rx="0.5" />
    <rect width="3" height="3" x="13" y="8" rx="0.5" />
    <rect width="3" height="3" x="18" y="8" rx="0.5" />
    <rect width="3" height="3" x="3" y="13" rx="0.5" />
    <rect width="3" height="3" x="8" y="13" rx="0.5" />
    <rect width="3" height="3" x="13" y="13" rx="0.5" />
    <rect width="3" height="3" x="18" y="13" rx="0.5" />
    <rect width="3" height="3" x="3" y="18" rx="0.5" />
    <rect width="3" height="3" x="8" y="18" rx="0.5" />
    <rect width="3" height="3" x="13" y="18" rx="0.5" />
    <rect width="3" height="3" x="18" y="18" rx="0.5" />
  </svg>
);

// ShopContent component that uses searchParams hooks
const ShopContent: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Read initial query parameter or badge parameter
  const initialCategory = searchParams.get('category') || 'All';
  const initialBadge = searchParams.get('badge') || '';
  const initialSearch = searchParams.get('q') || '';

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  
  // Sort and Grid Layout States
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high' | 'rating'>('newest');
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(3);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync category state with search query parameter changes
  useEffect(() => {
    const categoryParam = searchParams.get('category') || 'All';
    setSelectedCategory(categoryParam);
  }, [searchParams]);

  // Unique sizes and colors list from catalog for filter options
  const allSizes = useMemo(() => {
    const sizes = new Set<string>();
    PRODUCTS.forEach((p) => p.sizes.forEach((s) => sizes.add(s)));
    return Array.from(sizes).sort();
  }, []);

  const allColors = useMemo(() => {
    const colorsMap = new Map<string, string>();
    PRODUCTS.forEach((p) =>
      p.colors.forEach((c) => colorsMap.set(c.name, c.value))
    );
    return Array.from(colorsMap.entries());
  }, []);

  // Filter products list
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    // 1. Search Query
    if (initialSearch) {
      list = list.filter((p) =>
        p.name.toLowerCase().includes(initialSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(initialSearch.toLowerCase()) ||
        p.description.toLowerCase().includes(initialSearch.toLowerCase())
      );
    }

    // 2. Category
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    // 3. New Arrivals Badge
    if (initialBadge === 'new') {
      list = list.filter((p) => p.badge === 'new' || p.badge === 'limited');
    }

    // 4. Max Price
    list = list.filter((p) => p.price <= maxPrice);

    // 5. Colors Selection
    if (selectedColors.length > 0) {
      list = list.filter((p) =>
        p.colors.some((color) => selectedColors.includes(color.name))
      );
    }

    // 6. Sizes Selection
    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        p.sizes.some((size) => selectedSizes.includes(size))
      );
    }

    // 7. Stock status
    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    // 8. Sorting logic
    if (sortBy === 'newest') {
      // Show products with 'new' badge first, or default sequence
      list.sort((a, b) => {
        if (a.badge === 'new' && b.badge !== 'new') return -1;
        if (a.badge !== 'new' && b.badge === 'new') return 1;
        return 0;
      });
    } else if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [
    selectedCategory,
    maxPrice,
    selectedColors,
    selectedSizes,
    inStockOnly,
    sortBy,
    initialBadge,
    initialSearch,
  ]);

  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleColorToggle = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setMaxPrice(200);
    setSelectedColors([]);
    setSelectedSizes([]);
    setInStockOnly(false);
    setSortBy('newest');
    // Clear URL parameters
    router.push('/shop');
  };

  const activeFiltersCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (maxPrice < 200 ? 1 : 0) +
    selectedColors.length +
    selectedSizes.length +
    (inStockOnly ? 1 : 0) +
    (initialSearch ? 1 : 0) +
    (initialBadge ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 py-12 flex flex-col font-sans">
      {/* Top Header */}
      <div className="mb-12">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
          Apparel Studies
        </span>
        <h1 className="text-3xl sm:text-4xl font-light text-text-primary tracking-tight mt-1">
          {initialSearch
            ? `Search Results for "${initialSearch}"`
            : initialBadge === 'new'
            ? 'New Arrivals'
            : `${selectedCategory} Collection`}
        </h1>
        {initialSearch && (
          <p className="text-xs text-text-secondary mt-1">
            Found {filteredProducts.length} matching silhouettes.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sidebar: Filters (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3 space-y-8 pr-6 border-r border-border-muted/50">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest font-semibold text-text-primary flex items-center gap-2">
              <SlidersHorizontal className="h-4.5 w-4.5 stroke-[1.5]" />
              Filters
            </span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-[10px] font-mono uppercase tracking-widest text-text-secondary hover:text-text-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>

          {/* Categories List */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Category
            </h3>
            <div className="flex flex-col gap-2 text-sm font-medium">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'text-text-primary underline underline-offset-4 decoration-accent'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between">
              <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                Max Price
              </h3>
              <span className="text-xs font-mono font-medium">{formatCurrency(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="2000"
              max="15000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-accent bg-border-muted h-[2px] cursor-pointer"
            />
          </div>

          {/* Sizes filter */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Size
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {allSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSizeToggle(size)}
                  className={`h-9 min-w-[36px] px-2 text-xs font-mono border transition-colors cursor-pointer rounded-none ${
                    selectedSizes.includes(size)
                      ? 'border-accent bg-accent text-bg-primary'
                      : 'border-border-muted hover:border-text-primary text-text-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors Filter */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Color
            </h3>
            <div className="flex flex-wrap gap-2">
              {allColors.map(([name, hex]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleColorToggle(name)}
                  className={`h-7 w-7 rounded-full border transition-all cursor-pointer ${
                    selectedColors.includes(name)
                      ? 'ring-1 ring-accent ring-offset-2 border-transparent scale-105'
                      : 'border-neutral-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: hex }}
                  title={name}
                  aria-label={`Filter by color ${name}`}
                />
              ))}
            </div>
          </div>

          {/* Availability Toggle */}
          <div className="space-y-3 pt-2">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Availability
            </h3>
            <label className="flex items-center gap-2 text-sm text-text-primary cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded-none border-border-muted text-accent focus:ring-accent h-4 w-4"
              />
              <span>In Stock Only</span>
            </label>
          </div>
        </aside>

        {/* Right Catalog View */}
        <section className="lg:col-span-9 flex flex-col">
          {/* Controls Bar (Filter count, Sorting, Layout) */}
          <div className="flex items-center justify-between border-b border-border-muted/50 pb-4 mb-8">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 border border-border-muted px-4 py-2.5 text-xs uppercase tracking-wider font-semibold hover:border-text-primary transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </button>
              <span className="text-xs text-text-secondary font-medium">
                Showing {filteredProducts.length} results
              </span>
            </div>

            <div className="flex items-center gap-6">
              {/* Sorting */}
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-xs uppercase tracking-widest font-semibold text-text-secondary">
                  Sort:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent border-0 py-1 text-xs uppercase tracking-widest font-mono text-text-primary focus:ring-0 focus:outline-none cursor-pointer"
                >
                  <option value="newest">Featured</option>
                  <option value="price-low">Price: Low - High</option>
                  <option value="price-high">Price: High - Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>

              {/* Grid Columns Controls (Desktop Only) */}
              <div className="hidden sm:flex items-center gap-1.5 border-l border-border-muted/50 pl-6">
                <button
                  type="button"
                  onClick={() => setGridCols(2)}
                  className={`p-1.5 transition-colors cursor-pointer ${
                    gridCols === 2 ? 'text-text-primary' : 'text-text-secondary/40 hover:text-text-primary'
                  }`}
                  aria-label="2 columns grid"
                >
                  <Grid2X2 className="h-4 w-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridCols(3)}
                  className={`p-1.5 transition-colors cursor-pointer ${
                    gridCols === 3 ? 'text-text-primary' : 'text-text-secondary/40 hover:text-text-primary'
                  }`}
                  aria-label="3 columns grid"
                >
                  <Grid3X3 className="h-4 w-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridCols(4)}
                  className={`p-1.5 transition-colors cursor-pointer ${
                    gridCols === 4 ? 'text-text-primary' : 'text-text-secondary/40 hover:text-text-primary'
                  }`}
                  aria-label="4 columns grid"
                >
                  <Grid4 />
                </button>
              </div>
            </div>
          </div>

          {/* Active Tags list */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mb-8 items-center font-mono">
              <span className="text-[9px] uppercase tracking-widest text-text-secondary/80 mr-2">
                Active Filters:
              </span>
              
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1 bg-bg-card border border-border-muted px-2.5 py-1 text-[9px] uppercase text-text-primary">
                  {selectedCategory}
                  <button type="button" onClick={() => setSelectedCategory('All')} className="cursor-pointer">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              )}

              {maxPrice < 200 && (
                <span className="inline-flex items-center gap-1 bg-bg-card border border-border-muted px-2.5 py-1 text-[9px] uppercase text-text-primary">
                  Under ${maxPrice}
                  <button type="button" onClick={() => setMaxPrice(200)} className="cursor-pointer">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              )}

              {selectedColors.map((color) => (
                <span
                  key={color}
                  className="inline-flex items-center gap-1 bg-bg-card border border-border-muted px-2.5 py-1 text-[9px] uppercase text-text-primary"
                >
                  Color: {color}
                  <button type="button" onClick={() => handleColorToggle(color)} className="cursor-pointer">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              ))}

              {selectedSizes.map((size) => (
                <span
                  key={size}
                  className="inline-flex items-center gap-1 bg-bg-card border border-border-muted px-2.5 py-1 text-[9px] uppercase text-text-primary"
                >
                  Size: {size}
                  <button type="button" onClick={() => handleSizeToggle(size)} className="cursor-pointer">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              ))}

              {inStockOnly && (
                <span className="inline-flex items-center gap-1 bg-bg-card border border-border-muted px-2.5 py-1 text-[9px] uppercase text-text-primary">
                  In Stock
                  <button type="button" onClick={() => setInStockOnly(false)} className="cursor-pointer">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              )}

              {initialSearch && (
                <span className="inline-flex items-center gap-1 bg-bg-card border border-border-muted px-2.5 py-1 text-[9px] uppercase text-text-primary">
                  Query: {initialSearch}
                  <button type="button" onClick={() => router.push('/shop')} className="cursor-pointer">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              )}

              {initialBadge === 'new' && (
                <span className="inline-flex items-center gap-1 bg-bg-card border border-border-muted px-2.5 py-1 text-[9px] uppercase text-text-primary">
                  New Arrivals
                  <button type="button" onClick={() => router.push('/shop')} className="cursor-pointer">
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div
              className={`grid gap-x-8 gap-y-12 transition-all duration-300 grid-cols-1 ${
                gridCols === 2
                  ? 'sm:grid-cols-2'
                  : gridCols === 3
                  ? 'sm:grid-cols-2 md:grid-cols-3'
                  : 'sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Empty State if no product matches filters */
            <div className="py-24 flex flex-col items-center justify-center border border-dashed border-border-muted text-center max-w-xl mx-auto w-full px-6">
              <SlidersHorizontal className="h-8 w-8 text-text-secondary/20 mb-4 stroke-[1]" />
              <h3 className="text-sm uppercase tracking-widest font-semibold text-text-primary mb-1">
                No Products Match Your Filters
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-6">
                Try loosening your parameters or resetting the filters below to browse our core collections.
              </p>
              <Button onClick={resetAllFilters} variant="outline" size="sm">
                Reset All Filters
              </Button>
            </div>
          )}
        </section>
      </div>

      {/* Mobile Filters Drawer Slide out */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[600] lg:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileFiltersOpen(false)}
            className="fixed inset-0 bg-neutral-900/10 backdrop-blur-sm"
          />

          {/* Slider content */}
          <div className="fixed top-0 right-0 bottom-0 w-full sm:w-[380px] bg-bg-primary border-l border-border-muted p-6 overflow-y-auto flex flex-col justify-between font-sans">
            <div className="space-y-8">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border-muted pb-4">
                <span className="text-xs uppercase tracking-widest font-semibold text-text-primary">
                  Filter Options
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="p-1 cursor-pointer"
                  aria-label="Close filters"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                  Category
                </h3>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-2 border transition-colors cursor-pointer ${
                        selectedCategory === cat
                          ? 'border-accent bg-accent text-bg-primary'
                          : 'border-border-muted text-text-primary bg-bg-card'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Slider */}
              <div className="space-y-3">
                <div className="flex justify-between">
                  <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                    Max Price
                  </h3>
                  <span className="text-xs font-mono font-medium">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="200"
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-accent bg-border-muted h-[2px]"
                />
              </div>

              {/* Sizes */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                  Size
                </h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => handleSizeToggle(size)}
                      className={`h-9 min-w-[36px] px-2 text-xs font-mono border transition-colors cursor-pointer rounded-none ${
                        selectedSizes.includes(size)
                          ? 'border-accent bg-accent text-bg-primary'
                          : 'border-border-muted text-text-primary bg-bg-card'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                  Color
                </h3>
                <div className="flex flex-wrap gap-2">
                  {allColors.map(([name, hex]) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => handleColorToggle(name)}
                      className={`h-8 w-8 rounded-full border transition-all cursor-pointer ${
                        selectedColors.includes(name)
                          ? 'ring-1 ring-accent ring-offset-2 border-transparent scale-105'
                          : 'border-neutral-300'
                      }`}
                      style={{ backgroundColor: hex }}
                      title={name}
                    />
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                  Availability
                </h3>
                <label className="flex items-center gap-2 text-sm text-text-primary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="rounded-none border-border-muted text-accent focus:ring-accent h-4 w-4"
                  />
                  <span>In Stock Only</span>
                </label>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-border-muted flex gap-2">
              {activeFiltersCount > 0 && (
                <Button
                  onClick={resetAllFilters}
                  variant="outline"
                  className="w-1/3 text-xs"
                >
                  Reset
                </Button>
              )}
              <Button
                onClick={() => setIsMobileFiltersOpen(false)}
                variant="primary"
                className="flex-grow text-xs"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Shop page with Suspense wrapper to handle useSearchParams safely in Next.js builds
export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-24 flex flex-col justify-center items-center text-center font-sans">
        <span className="text-xs uppercase tracking-widest font-mono text-text-secondary mb-2 animate-pulse">Loading Collection</span>
        <div className="h-[1px] w-12 bg-text-primary animate-pulse" />
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
