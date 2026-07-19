'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { JOURNAL_ARTICLES } from '@/data/journalData';
import { PRODUCTS } from '@/data/products';
import { ArrowLeft, Clock, Share2, Bookmark, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/utils/formatCurrency';
import { useCartStore } from '@/store/cartStore';
import { useToastStore } from '@/store/toastStore';

export default function JournalArticlePage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const addToCart = useCartStore((state) => state.addToCart);
  const addToast = useToastStore((state) => state.addToast);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);

  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug) || JOURNAL_ARTICLES[0];

  // Reading progress bar calculation
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const taggedProducts = PRODUCTS.filter((p) => article.taggedProductSlugs.includes(p.slug));

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary pt-6 pb-24">
      {/* Sticky Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-neutral-200 z-[990]">
        <div
          className="h-full bg-text-primary transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Back Link */}
        <Link
          href="/journal"
          className="text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary flex items-center gap-1.5 font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" /> Return to Journal Series
        </Link>

        {/* Article Header */}
        <div className="space-y-4 border-b border-border-muted pb-8">
          <span className="inline-block px-3 py-1 bg-neutral-100 border border-border-muted text-[10px] uppercase font-mono tracking-wider text-text-primary">
            Series: {article.series}
          </span>

          <h1 className="text-3xl sm:text-5xl font-light leading-tight tracking-tight text-text-primary">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-sans">
            {article.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full relative overflow-hidden bg-neutral-200 border border-border-muted">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  fill
                  sizes="40px"
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div>
                <span className="font-semibold text-text-primary block">{article.author.name}</span>
                <span className="text-[11px] text-text-secondary">{article.author.role}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-text-secondary font-mono">
              <span>{article.publishedAt}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 stroke-[1.5]" /> {article.readingTimeMinutes} min read
              </span>
              <button
                type="button"
                onClick={handleShare}
                className="p-1.5 hover:bg-neutral-100 transition-colors text-text-primary cursor-pointer border border-border-muted"
                title="Share article link"
              >
                {copiedShare ? <Check className="h-3.5 w-3.5 text-emerald-600 stroke-[2.5]" /> : <Share2 className="h-3.5 w-3.5 stroke-[1.5]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="aspect-[16/9] w-full relative overflow-hidden border border-border-muted bg-neutral-100">
          <Image
            src={article.heroImage}
            alt={article.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
            unoptimized
          />
        </div>

        {/* Article Body Content */}
        <div className="max-w-2xl mx-auto space-y-6 text-sm sm:text-base leading-relaxed text-text-primary/90 font-sans">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Tagged Silhouettes Section */}
        {taggedProducts.length > 0 && (
          <div className="pt-10 border-t border-border-muted space-y-6">
            <div className="text-center">
              <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                Textiles In Context
              </span>
              <h2 className="text-xl uppercase tracking-widest font-light text-text-primary mt-1">
                Silhouettes Featured in This Article
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {taggedProducts.map((p) => (
                <div key={p.id} className="border border-border-muted p-4 bg-bg-card flex gap-4">
                  <div className="w-20 h-24 relative bg-neutral-100 border border-border-muted flex-shrink-0">
                    <Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover" unoptimized />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-semibold text-text-primary">{p.name}</h3>
                      <span className="text-xs font-mono text-text-secondary">{formatCurrency(p.price)}</span>
                    </div>
                    <Button
                      variant="outline"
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
        )}
      </div>
    </div>
  );
}
