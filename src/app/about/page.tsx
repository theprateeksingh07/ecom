import React from 'react';
import Image from 'next/image';

export const metadata = {
  title: 'Our Manifesto | NOVAIRE',
  description: 'Learn about the architectural design philosophy and material standards behind NOVAIRE / Studios.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-12 py-16 font-sans space-y-16">
      {/* Header */}
      <div className="text-center">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
          Brand History
        </span>
        <h1 className="text-4xl font-light text-text-primary tracking-tight mt-2">
          The Manifesto of NOVAIRE
        </h1>
        <p className="text-xs text-text-secondary leading-relaxed mt-2 max-w-md mx-auto">
          A design collective created to reject decorative noise and optimize structural silhouettes.
        </p>
      </div>

      {/* Hero Visual */}
      <div className="aspect-[21/9] relative bg-[#ECEAE6] border border-border-muted overflow-hidden">
        <Image
          src="/images/lifestyle_walking.png"
          alt="NOVAIRE Editorial Campaign"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Columns Copy */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4 text-xs font-mono uppercase tracking-widest text-text-secondary">
          01 / The Core Principles
        </div>
        <div className="md:col-span-8 text-sm text-text-secondary leading-relaxed space-y-4">
          <h3 className="text-base font-semibold text-text-primary uppercase tracking-wider mb-2">
            Quiet, Confident, Architectural
          </h3>
          <p>
            We believe that clothing is a form of soft architecture. It defines shape, creates lines, and projects presence. To fulfill this, we design from the thread up, ensuring the weight of the fabric is substantial enough to hold a clean drape.
          </p>
          <p>
            Our patterns reject surface decorations. You will find no loud branding prints, zero exterior logo stamps, and no neon accents. The visual character lies entirely in the tailoring cut and the raw textile texture.
          </p>
        </div>
      </div>

      <hr className="border-border-muted" />

      {/* Columns Copy 2 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4 text-xs font-mono uppercase tracking-widest text-text-secondary">
          02 / Fabrication Standards
        </div>
        <div className="md:col-span-8 text-sm text-text-secondary leading-relaxed space-y-4">
          <h3 className="text-base font-semibold text-text-primary uppercase tracking-wider mb-2">
            Heavy Organic Fibers
          </h3>
          <p>
            Most modern fashion utilizes thin, synthetic blends to accelerate factory turnaround. We choose otherwise. We work primarily with 450GSM combed organic cotton fleece, 280GSM heavyweight jersey, and organic wool-linen blends.
          </p>
          <p>
            These fibers are sourced from sustainable mills that treat water and protect biodiversity. By selecting heavyweight staples, we ensure our garments endure for seasons, gaining character with age instead of wearing thin.
          </p>
        </div>
      </div>
    </div>
  );
}
