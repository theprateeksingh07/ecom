'use client';

import React, { useState, useEffect } from 'react';
import ProductCard from '@/components/product/ProductCard';
import { SkeletonCard } from '@/components/ui/SkeletonCard';
import { Product } from '@/types';
import Link from 'next/link';

interface FeaturedCollectionProps {
  products: Product[];
}

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({ products }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 350);
    return () => clearTimeout(timer);
  }, []);

  const featuredProducts = products.slice(0, 4);

  return (
    <section className="w-full bg-bg-primary border-b border-border-muted py-18 md:py-24 lg:py-30 px-6 sm:px-12 select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-secondary">
              Curated Essentials
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-text-primary uppercase tracking-tight">
              Featured Collection
            </h2>
            <p className="text-xs sm:text-sm font-mono text-text-secondary max-w-[48ch]">
              Architectural essentials designed for everyday wear. Engineered to drape naturally and hold shape over years of use.
            </p>
          </div>

          <Link
            href="/shop"
            className="text-xs font-mono uppercase tracking-widest text-text-primary hover:text-text-secondary border-b border-text-primary/40 pb-0.5 transition-all self-start md:self-auto"
          >
            Explore Full Catalog &rarr;
          </Link>
        </div>

        {/* Product Grid with Skeleton Loader Support */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {isLoading
            ? Array.from({ length: 4 }).map((_, idx) => <SkeletonCard key={idx} />)
            : featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </div>
    </section>
  );
};
