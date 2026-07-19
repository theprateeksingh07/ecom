'use client';

import React from 'react';

export type EmptyStateType = 'cart' | 'search' | 'wishlist' | 'orders' | 'tracking' | '404' | 'error';

interface EmptyStateProps {
  type: EmptyStateType;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyStateIllustration: React.FC<EmptyStateProps> = ({
  type,
  title,
  description,
  action,
}) => {
  const renderIcon = () => {
    switch (type) {
      case 'cart':
        return (
          <svg className="w-12 h-12 text-text-secondary/60 stroke-[1.25]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        );
      case 'search':
        return (
          <svg className="w-12 h-12 text-text-secondary/60 stroke-[1.25]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        );
      case 'wishlist':
        return (
          <svg className="w-12 h-12 text-text-secondary/60 stroke-[1.25]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        );
      case 'orders':
      case 'tracking':
        return (
          <svg className="w-12 h-12 text-text-secondary/60 stroke-[1.25]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        );
      case '404':
      case 'error':
      default:
        return (
          <svg className="w-12 h-12 text-text-secondary/60 stroke-[1.25]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-bg-card border border-border-muted font-sans">
      <div className="w-20 h-20 rounded-full bg-neutral-50 flex items-center justify-center border border-border-muted/60 mb-5">
        {renderIcon()}
      </div>
      <h3 className="text-sm uppercase tracking-widest font-semibold text-text-primary mb-2">
        {title}
      </h3>
      <p className="text-xs text-text-secondary max-w-sm leading-relaxed mb-6 font-sans">
        {description}
      </p>
      {action && <div>{action}</div>}
    </div>
  );
};
