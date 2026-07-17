'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[88vh] min-h-[640px] bg-neutral-950 overflow-hidden flex items-center select-none"
    >
      {/* Background Hero Image with 800-1200ms slow reveal */}
      <motion.div
        initial={!prefersReducedMotion ? { opacity: 0, scale: 1.02 } : { opacity: 0.5, scale: 1 }}
        animate={{ opacity: 0.55, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src="/images/hero_model.png"
          alt="NOVAIRE Editorial Model"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          unoptimized
        />
      </motion.div>

      {/* Soft gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-950/40 to-transparent z-10" />

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 relative z-20 flex flex-col items-start font-sans">
        <motion.div
          variants={containerVariants}
          initial={!prefersReducedMotion ? 'hidden' : 'visible'}
          animate="visible"
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <motion.span
            variants={itemVariants}
            className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#FAFAF8]/60 mb-6 block"
          >
            NOVAIRE / Edition 01
          </motion.span>

          {/* Headline: Stacked 116px Desktop */}
          <motion.h1
            variants={itemVariants}
            className="text-[48px] sm:text-[64px] md:text-[88px] lg:text-[116px] font-light text-[#FAFAF8] tracking-tighter leading-[0.88] mb-8 uppercase"
          >
            <span className="block">ELEVATED</span>
            <span className="block">ESSENTIALS</span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            variants={itemVariants}
            className="text-xs sm:text-sm text-[#FAFAF8]/75 mb-8 leading-relaxed max-w-[44ch]"
          >
            Timeless silhouettes cut from heavyweight organic cotton and structured linen. Engineered to drape naturally, built to endure for years—not seasons.
          </motion.p>

          {/* Call-To-Actions */}
          <motion.div variants={itemVariants} className="flex items-center gap-6">
            <Button
              href="/shop"
              isMagnetic
              variant="primary"
              className="bg-[#FAFAF8] text-[#171717] hover:bg-neutral-200 active:bg-neutral-300 font-sans px-8 py-3 text-xs"
            >
              Shop Collection
            </Button>

            <a
              href="#manifesto"
              className="text-xs font-mono uppercase tracking-widest text-[#FAFAF8] hover:text-[#FAFAF8]/70 border-b border-[#FAFAF8]/40 pb-0.5 transition-all"
            >
              Explore Craftsmanship &rarr;
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom border divider line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/10 z-20" />
    </div>
  );
};
export default Hero;
