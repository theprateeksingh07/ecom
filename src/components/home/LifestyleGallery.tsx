'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export const LifestyleGallery: React.FC = () => {
  const items = [
    {
      id: 'gallery-1',
      src: '/images/hero_model.png',
      caption: 'Edition 01 / Studio Concrete Study',
      subtext: 'Autumn / Winter 2026',
      span: 'lg:col-span-6 aspect-[4/5]',
    },
    {
      id: 'gallery-2',
      src: '/images/products/hoodie_charcoal_front.png',
      caption: '450GSM Fleece Draping',
      subtext: 'Warm Charcoal',
      span: 'lg:col-span-3 aspect-[3/4]',
    },
    {
      id: 'gallery-3',
      src: '/images/products/pants_charcoal_front.png',
      caption: 'Architectural Pleated Tailoring',
      subtext: 'Wool-Tencel Blend',
      span: 'lg:col-span-3 aspect-[3/4]',
    },
    {
      id: 'gallery-4',
      src: '/images/products/knit_beige_front.png',
      caption: 'Textured Mock Neck Knitwear',
      subtext: 'Merino Organic Wool',
      span: 'lg:col-span-12 aspect-[21/9]',
    },
  ];

  return (
    <section className="w-full bg-bg-primary border-b border-border-muted py-24 md:py-32 lg:py-40 px-6 sm:px-12 select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-secondary">
              Visual Editorial
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-text-primary uppercase tracking-tight">
              Lifestyle &amp; Architectural Form
            </h2>
          </div>
          <span className="text-xs font-mono text-text-secondary">
            Magazine Composition / Volume 04
          </span>
        </div>

        {/* Staggered Magazine Composition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-center">
          {items.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -2 }}
              className={`relative bg-neutral-900 border border-border-muted overflow-hidden group cursor-pointer ${item.span}`}
            >
              {/* Background Image with Layered Motion (Scale 1.03 + Brightness shift) */}
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(max-width: 1200px) 100vw, 50vw"
                className="object-cover transition-all duration-700 ease-out group-hover:scale-103 group-hover:brightness-105 brightness-95 opacity-85 group-hover:opacity-100"
                unoptimized
              />

              {/* Dynamic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent transition-opacity duration-500 group-hover:opacity-60" />

              {/* Caption Tag (translateY layered motion) */}
              <div className="absolute bottom-6 left-6 right-6 z-10 transform transition-transform duration-300 group-hover:-translate-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FAFAF8]/70 block mb-1">
                  {item.subtext}
                </span>
                <h3 className="text-sm font-light text-[#FAFAF8] uppercase tracking-wide">
                  {item.caption}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
