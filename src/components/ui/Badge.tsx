import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'new' | 'limited' | 'sale' | 'sold-out';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'new', className = '' }) => {
  const baseStyles = 'inline-block text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 select-none rounded-none';

  const styles = {
    new: 'bg-accent text-bg-primary',
    limited: 'border border-accent text-accent',
    sale: 'bg-red-50 text-red-700 border border-red-200',
    'sold-out': 'bg-border-muted text-text-secondary line-through',
  };

  return (
    <span className={`${baseStyles} ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};
