import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="flex flex-col border-t border-b border-border-muted/30 py-6 animate-pulse select-none">
      {/* Image Skeleton */}
      <div className="aspect-[3/4] w-full bg-bg-card border border-border-muted/40 rounded-none mb-4 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-bg-primary/30 to-transparent animate-shimmer" />
      </div>

      {/* Title & Price Skeleton */}
      <div className="flex justify-between items-baseline mb-2">
        <div className="h-4 bg-bg-card rounded-xs w-2/3" />
        <div className="h-4 bg-bg-card rounded-xs w-1/5" />
      </div>

      {/* Colors bullet text Skeleton */}
      <div className="h-3 bg-bg-card/60 rounded-xs w-1/2 mt-1" />
    </div>
  );
};
