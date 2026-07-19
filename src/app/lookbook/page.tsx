'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { PRODUCTS } from '@/data/products';
import { Product } from '@/types';
import { formatCurrency } from '@/utils/formatCurrency';
import { useCartStore } from '@/store/cartStore';
import { useToastStore } from '@/store/toastStore';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  featuredProduct: Product;
}

export default function LookbookPage() {
  const addToCart = useCartStore((state) => state.addToCart);
  const addToast = useToastStore((state) => state.addToast);

  const [activeProductPanel, setActiveProductPanel] = useState<Product | null>(null);

  const lookbookItems: LookbookItem[] = [
    {
      id: 'look-1',
      title: 'Monochrome Outerwear Stance',
      subtitle: 'Obsidian Heavyweight Hoodie paired with Tailored Wool Trousers',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200',
      featuredProduct: PRODUCTS[0],
    },
    {
      id: 'look-2',
      title: 'Okayama Selvedge Denim Layering',
      subtitle: 'Unwashed Raw Indigo Overshirt with Premium Slub Tee',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1200',
      featuredProduct: PRODUCTS[1],
    },
    {
      id: 'look-3',
      title: 'Minimal Structural Silhouette',
      subtitle: 'Tailored Cropped Trouser with Natural Drape',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200',
      featuredProduct: PRODUCTS[2],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans text-[#FAF9F6] pt-10 pb-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Editorial Header */}
        <div className="text-center space-y-3 pt-6 border-b border-neutral-800 pb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-neutral-400">
            Visual Storytelling Experience
          </span>
          <h1 className="text-3xl sm:text-6xl font-light uppercase tracking-[0.2em] text-[#FAF9F6]">
            Atelier Lookbook
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed font-sans">
            An uninterrupted visual narrative. Hover over photography to reveal silhouette particulars; select any frame to open quiet atelier specifications.
          </p>
        </div>

        {/* Fullscreen Editorial Photography List */}
        <div className="space-y-24">
          {lookbookItems.map((look) => (
            <div key={look.id} className="space-y-6 group">
              <div
                onClick={() => setActiveProductPanel(look.featuredProduct)}
                className="aspect-[16/9] w-full relative overflow-hidden bg-neutral-900 border border-neutral-800 cursor-pointer"
              >
                <Image
                  src={look.image}
                  alt={look.title}
                  fill
                  sizes="100vw"
                  className="object-cover group-hover:scale-102 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  unoptimized
                />

                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 sm:p-12">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                    Featured Silhouette
                  </span>
                  <h3 className="text-xl sm:text-2xl uppercase tracking-widest font-light text-[#FAF9F6]">
                    {look.featuredProduct.name}
                  </h3>
                  <p className="text-xs font-mono text-neutral-300 mt-1">
                    {formatCurrency(look.featuredProduct.price)} — Select image for details
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-end border-b border-neutral-900 pb-4">
                <div>
                  <h2 className="text-lg uppercase tracking-widest font-light text-[#FAF9F6]">{look.title}</h2>
                  <p className="text-xs text-neutral-500 font-mono mt-0.5">{look.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProductPanel(look.featuredProduct)}
                  className="text-xs uppercase tracking-widest text-neutral-400 hover:text-[#FAF9F6] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  View Silhouette Panel <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quiet Slide-out Side Panel */}
      {activeProductPanel && (
        <>
          <div
            onClick={() => setActiveProductPanel(null)}
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs z-[980] cursor-pointer"
          />

          <div
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[460px] bg-[#0A0A0A] border-l border-neutral-800 z-[990] shadow-2xl p-8 flex flex-col justify-between font-sans text-[#FAF9F6]"
            role="dialog"
            aria-modal="true"
          >
            <div>
              <div className="flex justify-between items-center border-b border-neutral-800 pb-6 mb-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400">
                  Lookbook Silhouette Spec
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProductPanel(null)}
                  className="p-1 text-neutral-400 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              <div className="aspect-[3/4] w-full relative bg-neutral-900 border border-neutral-800 mb-6 overflow-hidden">
                <Image
                  src={activeProductPanel.images[0]}
                  alt={activeProductPanel.name}
                  fill
                  sizes="400px"
                  className="object-cover"
                  unoptimized
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                  {activeProductPanel.category}
                </span>
                <h3 className="text-xl uppercase tracking-widest font-light">{activeProductPanel.name}</h3>
                <span className="text-base font-mono font-semibold block">{formatCurrency(activeProductPanel.price)}</span>
                <p className="text-xs text-neutral-400 leading-relaxed pt-2">
                  {activeProductPanel.description}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800 space-y-3">
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  addToCart({
                    product: activeProductPanel,
                    quantity: 1,
                    selectedColor: activeProductPanel.colors[0]?.name || 'Standard',
                    selectedSize: activeProductPanel.sizes[0] || 'M',
                  });
                  addToast(`${activeProductPanel.name} added to bag.`, 'success');
                  setActiveProductPanel(null);
                }}
                className="w-full bg-[#FAF9F6] text-[#0A0A0A] hover:bg-neutral-200"
              >
                Add to Bag
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
