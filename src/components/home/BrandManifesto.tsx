import React from 'react';

export const BrandManifesto: React.FC = () => {
  return (
    <section
      id="manifesto"
      className="w-full bg-bg-primary border-b border-border-muted py-24 md:py-32 lg:py-40 px-6 sm:px-12 select-none"
    >
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-secondary mb-8">
          Brand Manifesto
        </span>

        <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-text-primary tracking-tight leading-[1.2] max-w-[50ch] mb-10">
          Every element earns its place.<br className="hidden sm:inline" />
          Designed with intention. Crafted to endure.<br className="hidden sm:inline" />
          Built to be worn for years—not seasons.
        </h2>

        <div className="w-12 h-[1px] bg-border-muted mb-10" />

        <p className="text-xs sm:text-sm text-text-secondary font-mono leading-relaxed max-w-[64ch]">
          We eliminate redundant ornament in pursuit of architectural proportion, heavyweight organic textiles, and precise craftsmanship that stands quietly confident.
        </p>
      </div>
    </section>
  );
};
