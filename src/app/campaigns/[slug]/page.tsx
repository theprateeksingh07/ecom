'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { CAMPAIGNS } from '@/data/campaignData';
import { PRODUCTS } from '@/data/products';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/utils/formatCurrency';
import { useCartStore } from '@/store/cartStore';
import { useToastStore } from '@/store/toastStore';

export default function CampaignDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const addToCart = useCartStore((state) => state.addToCart);
  const addToast = useToastStore((state) => state.addToast);

  const campaign = CAMPAIGNS.find((c) => c.slug === slug) || CAMPAIGNS[0];
  const featuredProducts = PRODUCTS.filter((p) => campaign.featuredProductSlugs.includes(p.slug));

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary pt-6 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back link */}
        <Link
          href="/campaigns"
          className="text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary flex items-center gap-1.5 font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" /> All Campaigns
        </Link>

        {/* Campaign Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            {campaign.season} • {campaign.collection}
          </span>
          <h1 className="text-3xl sm:text-5xl font-light uppercase tracking-widest text-text-primary">
            {campaign.title}
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed font-sans">{campaign.description}</p>
        </div>

        <div className="aspect-[21/9] w-full relative overflow-hidden border border-border-muted bg-neutral-100">
          <Image
            src={campaign.heroImage}
            alt={campaign.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
            unoptimized
          />
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {campaign.galleryImages.map((img, idx) => (
            <div key={idx} className="aspect-[4/3] relative border border-border-muted bg-neutral-100 overflow-hidden">
              <Image src={img} alt={`${campaign.title} look ${idx + 1}`} fill sizes="50vw" className="object-cover" unoptimized />
            </div>
          ))}
        </div>

        {/* Shop The Look Grid */}
        <div className="pt-10 border-t border-border-muted space-y-8">
          <div className="text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Campaign Collection
            </span>
            <h2 className="text-2xl uppercase tracking-widest font-light text-text-primary mt-1">
              Shop The Campaign Looks
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {featuredProducts.map((p) => (
              <div key={p.id} className="border border-border-muted p-5 bg-bg-card flex gap-4">
                <div className="w-24 h-32 relative bg-neutral-100 border border-border-muted flex-shrink-0">
                  <Image src={p.images[0]} alt={p.name} fill sizes="96px" className="object-cover" unoptimized />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-semibold text-text-primary mb-1">{p.name}</h3>
                    <span className="text-xs font-mono text-text-secondary">{formatCurrency(p.price)}</span>
                    <p className="text-[10px] text-text-secondary/70 italic mt-1">{p.fabric}</p>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      addToCart({
                        product: p,
                        quantity: 1,
                        selectedColor: p.colors[0]?.name || 'Standard',
                        selectedSize: p.sizes[0] || 'M',
                      });
                      addToast(`${p.name} added to bag.`, 'success');
                    }}
                    className="w-full text-[10px]"
                  >
                    Add to Bag
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
