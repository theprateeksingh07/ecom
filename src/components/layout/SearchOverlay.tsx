'use client';

import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, TrendingUp, History, ArrowRight } from 'lucide-react';
import { useSearchStore } from '@/store/searchStore';
import { PRODUCTS } from '@/data/products';
import Link from 'next/link';
import Image from 'next/image';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { formatCurrency } from '@/utils/formatCurrency';

export const SearchOverlay: React.FC = () => {
  const {
    isOpen,
    setIsOpen,
    query,
    setQuery,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    trendingSearches,
  } = useSearchStore();

  const inputRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, setIsOpen]);

  // Filter products based on search query
  const filteredProducts = query.trim()
    ? PRODUCTS.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addRecentSearch(query.trim());
      // Here you would navigate to the full search page
    }
  };

  const handleSuggestionClick = (term: string) => {
    setQuery(term);
    addRecentSearch(term);
    inputRef.current?.focus();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-neutral-900/10 backdrop-blur-sm z-[990] cursor-pointer"
          />

          {/* Search Drawer Panel */}
          <motion.div
            ref={overlayRef}
            initial={!prefersReducedMotion ? { y: '-100%' } : { opacity: 0 }}
            animate={!prefersReducedMotion ? { y: 0 } : { opacity: 1 }}
            exit={!prefersReducedMotion ? { y: '-100%' } : { opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 bg-bg-primary border-b border-border-muted z-[991] shadow-sm flex flex-col pt-24 pb-12 px-6 sm:px-12"
            role="dialog"
            aria-modal="true"
            aria-label="Search Catalog"
          >
            <div className="max-w-7xl mx-auto w-full flex flex-col">
              {/* Top Row: Form */}
              <div className="flex items-center justify-between border-b border-text-primary pb-4 mb-8">
                <form onSubmit={handleSearchSubmit} className="flex-grow flex items-center mr-4">
                  <Search className="h-5 w-5 text-text-primary stroke-[1.5] mr-4 flex-shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by category, item, or fit..."
                    className="w-full bg-transparent text-xl font-sans tracking-tight text-text-primary placeholder:text-text-secondary/35 focus:outline-none"
                  />
                </form>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-neutral-100 transition-colors rounded-full cursor-pointer flex-shrink-0"
                  aria-label="Close search overlay"
                >
                  <X className="h-5 w-5 text-text-primary stroke-[1.5]" />
                </button>
              </div>

              {/* Bottom Row: Suggestions vs Results */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 min-h-[250px]">
                {/* Left Side: Trends and History (Only shown when query is empty) */}
                {!query && (
                  <>
                    <div className="md:col-span-6 flex flex-col">
                      <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary mb-4 flex items-center gap-2">
                        <TrendingUp className="h-3.5 w-3.5" />
                        Trending Searches
                      </h3>
                      <ul className="space-y-3 font-sans text-sm font-medium">
                        {trendingSearches.map((term) => (
                          <li key={term}>
                            <button
                              type="button"
                              onClick={() => handleSuggestionClick(term)}
                              className="text-text-primary hover:text-text-secondary transition-colors flex items-center justify-between w-full group cursor-pointer"
                            >
                              <span>{term}</span>
                              <ArrowRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:col-span-6 flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary flex items-center gap-2">
                          <History className="h-3.5 w-3.5" />
                          Recent History
                        </h3>
                        {recentSearches.length > 0 && (
                          <button
                            type="button"
                            onClick={clearRecentSearches}
                            className="text-[10px] font-mono uppercase tracking-widest text-text-secondary hover:text-text-primary hover:underline cursor-pointer"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                      {recentSearches.length > 0 ? (
                        <ul className="space-y-3 font-sans text-sm font-medium">
                          {recentSearches.map((term) => (
                            <li key={term}>
                              <button
                                type="button"
                                onClick={() => handleSuggestionClick(term)}
                                className="text-text-primary hover:text-text-secondary transition-colors text-left w-full cursor-pointer"
                              >
                                {term}
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-text-secondary/50 italic">No recent searches</p>
                      )}
                    </div>
                  </>
                )}

                {/* Search Results (Shown when query is present) */}
                {query && (
                  <div className="md:col-span-12 flex flex-col">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary mb-4">
                      Search Results ({filteredProducts.length})
                    </h3>

                    {filteredProducts.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                          <Link
                            key={product.id}
                            href={`/product/${product.slug}`}
                            onClick={() => {
                              addRecentSearch(query);
                              setIsOpen(false);
                            }}
                            className="group flex flex-col"
                          >
                            {/* Product Image Frame */}
                            <div className="aspect-[3/4] relative bg-bg-card border border-border-muted overflow-hidden mb-3">
                              <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                                // Mock static assets will be updated during Phase 2
                                unoptimized
                              />
                              {product.badge && (
                                <div className="absolute top-2 left-2 z-10">
                                  <span className="bg-accent text-bg-primary text-[9px] uppercase font-mono tracking-widest px-2 py-0.5">
                                    {product.badge}
                                  </span>
                                </div>
                              )}
                            </div>
                            <span className="text-xs font-mono uppercase tracking-widest text-text-secondary mb-1">
                              {product.category}
                            </span>
                            <h4 className="text-sm font-medium text-text-primary group-hover:underline mb-0.5">
                              {product.name}
                            </h4>
                            <span className="text-sm font-mono text-text-primary">
                              {formatCurrency(product.price)}
                            </span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 flex flex-col items-center justify-center border border-dashed border-border-muted text-center">
                        <p className="text-sm text-text-secondary font-medium mb-1">No products found matching "{query}"</p>
                        <p className="text-xs text-text-secondary/70">Check for spelling errors or try other search keywords.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default SearchOverlay;
