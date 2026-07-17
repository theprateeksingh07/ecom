import React from 'react';

export const EditorialReviews: React.FC = () => {
  const reviews = [
    {
      name: 'Alexander V.',
      location: 'London, UK',
      verified: 'Verified Purchaser',
      quote: 'The weight of the fleece hoodie is incredible. It drapes perfectly and holds its structure.',
    },
    {
      name: 'Julian P.',
      location: 'Paris, France',
      verified: 'Verified Purchaser',
      quote: 'Beautiful drape. The fabric feels luxurious, breathable, and exceptionally durable.',
    },
    {
      name: 'Marcus L.',
      location: 'Tokyo, Japan',
      verified: 'Verified Purchaser',
      quote: 'Hands down the finest heavyweight t-shirt I own. The collar never loses shape.',
    },
  ];

  const pressLogos = [
    'VOGUE',
    'GQ MAGAZINE',
    'MONOCLE',
    'ARCHITECTURAL DIGEST',
    'HYPEBEAST',
  ];

  return (
    <section className="w-full bg-bg-card border-b border-border-muted py-24 md:py-32 lg:py-40 px-6 sm:px-12 select-none">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Editorial Press Mentions "Featured In" */}
        <div className="space-y-6 text-center">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-secondary">
            Featured In &amp; Editorial Recognition
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
            {pressLogos.map((logo, idx) => (
              <span
                key={idx}
                className="text-xs sm:text-sm font-mono font-semibold tracking-[0.25em] text-text-primary uppercase"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full h-[1px] bg-border-muted/50" />

        {/* Client Reviews (NO STAR RATINGS - Understated Trust) */}
        <div className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-secondary">
              Client Observations
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-text-primary uppercase tracking-tight">
              Understated Endorsements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-border-muted/50">
            {reviews.map((rev, idx) => (
              <div key={idx} className={`space-y-4 ${idx > 0 ? 'pt-8 md:pt-0 md:pl-8' : ''}`}>
                <p className="text-sm font-serif italic text-text-primary leading-relaxed">
                  "{rev.quote}"
                </p>
                <div className="pt-2">
                  <div className="text-xs font-mono font-medium text-text-primary uppercase">
                    {rev.name}
                  </div>
                  <div className="text-[10px] font-mono text-text-secondary">
                    {rev.location} &bull; {rev.verified}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
