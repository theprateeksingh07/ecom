'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore';
import { PRODUCTS } from '@/data/products';
import { formatCurrency } from '@/utils/formatCurrency';

export const RecentlyViewed: React.FC = () => {
  const recentlyViewedIds = useRecentlyViewedStore((state) => state.recentlyViewedIds);
  const items = PRODUCTS.filter((p) => recentlyViewedIds.includes(p.id));

  if (items.length === 0) return null;

  return (
    <div className="pt-12 border-t border-border-muted space-y-6 font-sans">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Session History
          </span>
          <h2 className="text-xl uppercase tracking-widest font-light text-text-primary mt-0.5">
            Recently Viewed Silhouettes
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map((p) => (
          <div key={p.id} className="group border border-border-muted/60 p-3 bg-bg-card">
            <div className="aspect-[3/4] w-full relative bg-neutral-100 overflow-hidden mb-2">
              <Link href={`/product/${p.slug}`}>
                <Image
                  src={p.images[0]}
                  alt={p.name}
                  fill
                  sizes="200px"
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                  unoptimized
                />
              </Link>
            </div>
            <h3 className="text-xs font-semibold text-text-primary truncate">
              <Link href={`/product/${p.slug}`} className="hover:underline">{p.name}</Link>
            </h3>
            <span className="text-xs font-mono text-text-secondary">{formatCurrency(p.price)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
