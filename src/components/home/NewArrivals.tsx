import React from 'react';
import ProductCard from '@/components/product/ProductCard';
import { Product } from '@/types';
import Link from 'next/link';

interface NewArrivalsProps {
  products: Product[];
}

export const NewArrivals: React.FC<NewArrivalsProps> = ({ products }) => {
  const newItems = products.filter((p) => p.badge === 'new' || p.badge === 'limited').slice(0, 4);

  return (
    <section className="w-full bg-bg-card border-b border-border-muted py-18 md:py-24 lg:py-30 px-6 sm:px-12 select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-secondary">
              Fresh Cut Silhouettes
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-text-primary uppercase tracking-tight">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-mono uppercase tracking-widest text-text-primary hover:text-text-secondary border-b border-text-primary/40 pb-0.5 transition-all self-start md:self-auto"
          >
            View All Release &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
