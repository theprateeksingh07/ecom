'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CAMPAIGNS } from '@/data/campaignData';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CampaignsPage() {
  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Hero */}
        <div className="text-center border-b border-border-muted pb-10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Seasonal Storytelling
          </span>
          <h1 className="text-3xl sm:text-5xl font-light uppercase tracking-widest text-text-primary mt-1 mb-3">
            Atelier Campaigns
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary max-w-lg mx-auto leading-relaxed">
            First-class editorial collections showcasing our seasonal fabric developments and capsule releases.
          </p>
        </div>

        {/* Campaign List */}
        <div className="space-y-16">
          {CAMPAIGNS.map((campaign) => (
            <div
              key={campaign.id}
              className="group border border-border-muted bg-bg-card grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden items-center"
            >
              {/* Hero Photo (7 Cols) */}
              <div className="lg:col-span-7 aspect-[16/10] relative overflow-hidden bg-neutral-100">
                <Image
                  src={campaign.heroImage}
                  alt={campaign.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-103 transition-transform duration-700"
                  unoptimized
                />
                <span className="absolute top-4 left-4 bg-bg-primary/95 backdrop-blur-xs px-3 py-1.5 text-[10px] uppercase font-mono tracking-wider border border-border-muted text-text-primary">
                  {campaign.season} • {campaign.collection}
                </span>
              </div>

              {/* Campaign Story Details (5 Cols) */}
              <div className="lg:col-span-5 p-6 sm:p-10 space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-700 font-medium block mb-1">
                    ● Active Release
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-widest text-text-primary">
                    {campaign.title}
                  </h2>
                  <p className="text-xs text-text-secondary font-mono mt-1">{campaign.tagline}</p>
                </div>

                <p className="text-xs text-text-secondary leading-relaxed font-sans">
                  {campaign.description}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/campaigns/${campaign.slug}`}
                    className="inline-flex items-center gap-2 border border-text-primary px-6 py-3 text-xs uppercase tracking-widest font-medium text-text-primary hover:bg-text-primary hover:text-bg-primary transition-colors cursor-pointer"
                  >
                    Explore Campaign Narrative <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
