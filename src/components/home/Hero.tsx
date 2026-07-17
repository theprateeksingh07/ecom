'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[90vh] min-h-[600px] bg-neutral-950 overflow-hidden flex items-center select-none"
    >
      {/* Background Hero Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/images/hero_model.png"
          alt="NOVAIRE Editorial Model"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45 scale-100"
          unoptimized
        />
      </div>

      {/* Static dimming layer for text contrast */}
      <div className="absolute inset-0 bg-neutral-950/30 z-10" />

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 relative z-20 flex flex-col items-start font-sans">
        <motion.div
          initial={!prefersReducedMotion ? { opacity: 0, y: 12 } : { opacity: 1 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FAFAF8]/60 mb-6 block">
            NOVAIRE / Autumn Winter Collection
          </span>
          <h1 className="text-[48px] sm:text-[56px] md:text-[80px] lg:text-[116px] font-light text-[#FAFAF8] tracking-tighter leading-[0.9] mb-8 uppercase">
            <span className="block">ELEVATED</span>
            <span className="block">ESSENTIALS</span>
          </h1>
          <p className="text-sm text-[#FAFAF8]/75 mb-8 leading-relaxed max-w-[42ch]">
            Timeless silhouettes cut from heavyweight organic cotton and structured linen. Engineered to drape perfectly, built to endure.
          </p>
          <div className="flex gap-4">
            <Button
              href="/shop"
              isMagnetic
              variant="primary"
              className="bg-[#FAFAF8] text-[#171717] hover:bg-neutral-200 active:bg-neutral-300 font-sans"
            >
              Shop Collection
            </Button>
            <Button
              href="/about"
              variant="outline"
              className="border-[#FAFAF8] text-[#FAFAF8] hover:bg-[#FAFAF8]/10 hover:text-[#FAFAF8] font-sans"
            >
              Our Manifesto
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/5 z-20" />
    </div>
  );
};
export default Hero;
