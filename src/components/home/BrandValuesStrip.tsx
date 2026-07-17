import React from 'react';
import { ShieldCheck, Leaf, Feather, Clock } from 'lucide-react';

export const BrandValuesStrip: React.FC = () => {
  const values = [
    {
      icon: ShieldCheck,
      title: 'Designed to Last',
      description: 'Engineered with structural seams and pre-shrunk organic fabrics to retain fit over years of wear.',
    },
    {
      icon: Leaf,
      title: 'Natural Materials',
      description: 'Sourced exclusively from certified 450GSM organic fleece, pure wool, and breathable linen.',
    },
    {
      icon: Feather,
      title: 'Thoughtful Construction',
      description: 'Finished with double-stitched kangaroo pockets, French seams, and genuine mother-of-pearl buttons.',
    },
    {
      icon: Clock,
      title: 'Timeless Design',
      description: 'Restrained architectural silhouettes designed to transcend seasonal fashion cycles.',
    },
  ];

  return (
    <section className="w-full bg-bg-card border-b border-border-muted py-16 md:py-20 lg:py-24 px-6 sm:px-12 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
        {values.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="flex flex-col items-start space-y-3">
              <div className="h-9 w-9 rounded-full border border-border-muted bg-bg-primary flex items-center justify-center text-text-primary">
                <Icon className="h-4 w-4 stroke-[1.5]" />
              </div>
              <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="text-xs font-sans text-text-secondary leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
