import React from 'react';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: 'Page Not Found | NOVAIRE',
  description: 'The requested route or product silhouette could not be located.',
};

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center font-sans space-y-6 flex-grow flex flex-col justify-center items-center">
      <span className="text-sm font-mono uppercase tracking-[0.2em] text-text-secondary/60">
        404 / ERROR
      </span>
      <h1 className="text-3xl sm:text-4xl font-light text-text-primary tracking-tight mt-2">
        Silhouette Not Found
      </h1>
      <p className="text-xs text-text-secondary leading-relaxed max-w-sm mx-auto">
        We couldn't find the page or apparel items you were looking for. It might have been moved or is currently out of seasonal release.
      </p>
      
      <div className="flex gap-4 pt-4">
        <Button href="/" variant="primary" className="text-xs font-mono py-2.5 px-6">
          Go to Home
        </Button>
        <Button href="/shop" variant="outline" className="text-xs font-mono py-2.5 px-6">
          Explore Shop
        </Button>
      </div>
    </div>
  );
}
