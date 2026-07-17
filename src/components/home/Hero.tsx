'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || prefersReducedMotion) return;
    
    const { left, top } = containerRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    setSpotlightPos({ x, y });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-[85vh] min-h-[500px] bg-neutral-900 overflow-hidden flex items-center select-none"
    >
      {/* Background Hero Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/images/hero_model.png"
          alt="NOVAIRE Editorial Model"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-90 scale-100"
          unoptimized
        />
      </div>

      {/* Mouse spotlight overlay (Hidden when prefers-reduced-motion is true) */}
      {!prefersReducedMotion && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(circle 350px at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(255, 255, 255, 0.08), transparent 80%)`,
          }}
        />
      )}

      {/* Static dimming layer for text contrast */}
      <div className="absolute inset-0 bg-neutral-950/20 z-10" />

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 relative z-20 flex flex-col items-start font-sans">
        <motion.div
          initial={!prefersReducedMotion ? { opacity: 0, y: 30 } : { opacity: 1 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#FAFAF8]/70 mb-4 block">
            NOVAIRE / Studios
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#FAFAF8] tracking-tight leading-[1.05] mb-6 text-balance">
            Quiet confidence.<br />Architectural forms.
          </h1>
          <p className="text-sm text-[#FAFAF8]/80 mb-8 leading-relaxed max-w-sm">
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
              className="border-[#FAFAF8] text-[#FAFAF8] hover:bg-[#FAFAF8] hover:text-[#171717] font-sans"
            >
              Our Manifesto
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/10 z-20" />
    </div>
  );
};
export default Hero;
