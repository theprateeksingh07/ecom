'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { JOURNAL_ARTICLES, JOURNAL_SERIES, JournalArticle } from '@/data/journalData';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';

export default function JournalPage() {
  const [selectedSeries, setSelectedSeries] = useState<string>('All Series');

  const filteredArticles =
    selectedSeries === 'All Series'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.series === selectedSeries);

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Hero */}
        <div className="text-center border-b border-border-muted pb-10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Editorial & Textile Reflections
          </span>
          <h1 className="text-3xl sm:text-5xl font-light uppercase tracking-widest text-text-primary mt-1 mb-3">
            Atelier Journal
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary max-w-lg mx-auto leading-relaxed">
            Curated series exploring garment architecture, raw materials, slow tailoring, and design philosophy.
          </p>
        </div>

        {/* Series Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-border-muted pb-6">
          {JOURNAL_SERIES.map((series) => (
            <button
              key={series}
              type="button"
              onClick={() => setSelectedSeries(series)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer border ${
                selectedSeries === series
                  ? 'border-text-primary bg-text-primary text-bg-primary'
                  : 'border-border-muted text-text-secondary hover:text-text-primary hover:border-text-primary bg-bg-card'
              }`}
            >
              {series}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group border border-border-muted bg-bg-card flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="aspect-[16/10] w-full relative overflow-hidden bg-neutral-100">
                  <Image
                    src={article.heroImage}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                    unoptimized
                  />
                  <span className="absolute top-3 left-3 bg-bg-primary/95 backdrop-blur-xs text-text-primary px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider border border-border-muted">
                    {article.series}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] font-mono text-text-secondary">
                    <span>{article.publishedAt}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 stroke-[1.5]" /> {article.readingTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="text-base font-medium text-text-primary leading-snug group-hover:underline">
                    <Link href={`/journal/${article.slug}`}>{article.title}</Link>
                  </h2>

                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-border-muted/50 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full relative overflow-hidden bg-neutral-200">
                    <Image
                      src={article.author.avatar}
                      alt={article.author.name}
                      fill
                      sizes="24px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <span className="text-[11px] font-medium text-text-primary">{article.author.name}</span>
                </div>

                <Link
                  href={`/journal/${article.slug}`}
                  className="text-xs uppercase tracking-wider font-semibold text-text-primary flex items-center gap-1 hover:underline"
                >
                  Read Series <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
