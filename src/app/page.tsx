'use client';

import React, { useState } from 'react';
import { Hero } from '@/components/home/Hero';
import { BrandManifesto } from '@/components/home/BrandManifesto';
import { BrandValuesStrip } from '@/components/home/BrandValuesStrip';
import { FeaturedCollection } from '@/components/home/FeaturedCollection';
import { NewArrivals } from '@/components/home/NewArrivals';
import { CraftsmanshipNarrative } from '@/components/home/CraftsmanshipNarrative';
import { LifestyleGallery } from '@/components/home/LifestyleGallery';
import { BestSellers } from '@/components/home/BestSellers';
import { EditorialReviews } from '@/components/home/EditorialReviews';
import { PRODUCTS } from '@/data/products';
import { ArrowRight } from 'lucide-react';
import { useToastStore } from '@/store/toastStore';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const addToast = useToastStore((state) => state.addToast);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      addToast('Thank you for subscribing to NOVAIRE private releases.', 'success');
      setEmail('');
    }
  };

  return (
    <div className="w-full flex flex-col bg-bg-primary overflow-x-hidden select-none">
      {/* 01. Editorial Hero */}
      <Hero />

      {/* 02. Brand Manifesto */}
      <BrandManifesto />

      {/* 03. Brand Values Strip */}
      <BrandValuesStrip />

      {/* 04. Featured Collection */}
      <FeaturedCollection products={PRODUCTS} />

      {/* 05. New Arrivals */}
      <NewArrivals products={PRODUCTS} />

      {/* 06. Craftsmanship Narrative */}
      <CraftsmanshipNarrative />

      {/* 07. Lifestyle & Architectural Gallery */}
      <LifestyleGallery />

      {/* 08. Best Sellers */}
      <BestSellers products={PRODUCTS} />

      {/* 09. Editorial Reviews & Press Trust */}
      <EditorialReviews />

      {/* 10. Newsletter Sign-up */}
      <section className="w-full bg-bg-card border-b border-border-muted py-16 md:py-20 lg:py-24 px-6 sm:px-12">
        <div className="max-w-xl mx-auto text-center space-y-6">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-secondary">
            Private Access
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-text-primary uppercase tracking-tight">
            Subscribe to Seasonal Releases
          </h2>
          <p className="text-xs font-mono text-text-secondary leading-relaxed">
            Receive early notifications for small-batch releases, tactile fabric studies, and private lookbooks.
          </p>

          <form onSubmit={handleSubscribe} className="relative w-full max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL ADDRESS"
              className="w-full bg-bg-primary border border-border-muted px-4 py-3.5 text-xs font-mono uppercase tracking-widest text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-text-primary rounded-none"
            />
            <button
              type="submit"
              className="absolute right-0 top-0 bottom-0 px-5 bg-text-primary text-bg-primary hover:bg-text-primary/90 transition-colors cursor-pointer flex items-center justify-center"
              aria-label="Subscribe"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
