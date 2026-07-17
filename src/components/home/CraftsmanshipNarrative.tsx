import React from 'react';

export const CraftsmanshipNarrative: React.FC = () => {
  const stories = [
    {
      title: '450 GSM Organic Cotton',
      narrative: 'Dense enough to drape naturally. Soft enough for everyday wear.',
      detail: 'Milled from long-staple organic cotton fibers, providing a heavy, structured weight that maintains architectural drape without stiffness.',
    },
    {
      title: 'French Seam Construction',
      narrative: 'Finished inside and out for durability that improves over time.',
      detail: 'Enclosed raw fabric edges double-stitched for clean interior lines. Eliminates chafing and prevents seam unraveling across years of wash cycles.',
    },
    {
      title: 'Garment-Dyed Color Depth',
      narrative: 'Depth of color that evolves with every wash.',
      detail: 'Piece-dyed after tailoring to create subtle tonal variations across seams, establishing a rich patina that grows more personal over time.',
    },
  ];

  return (
    <section className="w-full bg-bg-card border-b border-border-muted py-24 md:py-32 lg:py-40 px-6 sm:px-12 select-none">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-text-secondary">
            Materials &amp; Narrative
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-text-primary tracking-tight uppercase">
            Craftsmanship &amp; Material Story
          </h2>
          <p className="text-xs sm:text-sm font-mono text-text-secondary">
            Luxury apparel built on structural intent, tactile warmth, and uncompromising finishing.
          </p>
        </div>

        {/* 3-Column Narrative Stories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-border-muted/50">
          {stories.map((story, idx) => (
            <div key={idx} className={`space-y-4 ${idx > 0 ? 'pt-8 md:pt-0 md:pl-8' : ''}`}>
              <span className="text-[10px] font-mono text-text-secondary border border-border-muted px-2 py-0.5 rounded-xs">
                0{idx + 1} / CRAFT
              </span>
              <h3 className="text-xl font-light text-text-primary uppercase tracking-tight">
                {story.title}
              </h3>
              <p className="text-sm text-text-primary font-serif italic leading-relaxed">
                "{story.narrative}"
              </p>
              <p className="text-xs text-text-secondary font-sans leading-relaxed">
                {story.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
