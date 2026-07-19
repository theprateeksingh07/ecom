'use client';

import React, { forwardRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useMagnetic } from '@/hooks/useMagnetic';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'link' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  isMagnetic?: boolean;
  href?: string; // Optional navigation href
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = '',
      variant = 'primary',
      size = 'md',
      isLoading = false,
      isMagnetic = false,
      href,
      children,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = usePrefersReducedMotion();
    const magnetic = useMagnetic(12);

    const baseStyles =
      'inline-flex items-center justify-center font-sans font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none tracking-tight select-none cursor-pointer';

    const variants = {
      primary: 'bg-accent text-bg-primary hover:bg-neutral-800 active:bg-neutral-900 rounded-none',
      secondary: 'bg-bg-card text-text-primary border border-border-muted hover:bg-bg-primary active:bg-neutral-100 rounded-none',
      outline: 'bg-transparent text-text-primary border border-text-primary hover:bg-text-primary hover:text-bg-primary active:bg-neutral-900 rounded-none',
      glass: 'glass-btn-secondary text-text-primary border border-border-muted rounded-none',
      link: 'bg-transparent text-text-primary hover:underline p-0 border-0 h-auto w-auto inline font-normal',
    };

    const sizes = {
      sm: 'px-4 py-2 text-xs uppercase tracking-wider',
      md: 'px-6 py-3.5 text-sm uppercase tracking-wider',
      lg: 'px-8 py-4 text-base uppercase tracking-wider',
    };

    const classes = `${baseStyles} ${variant !== 'link' ? sizes[size] : ''} ${variants[variant]} ${className}`;

    // Render as Navigation Link if href is provided
    if (href) {
      if (isMagnetic && !prefersReducedMotion) {
        return (
          <motion.a
            ref={(node) => {
              magnetic.ref.current = node;
              if (ref) {
                if (typeof ref === 'function') ref(node as any);
                else (ref as React.MutableRefObject<any>).current = node;
              }
            }}
            href={href}
            style={{ x: magnetic.position.x, y: magnetic.position.y }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className={classes}
            {...(props as any)}
          >
            {children}
          </motion.a>
        );
      }

      return (
        <Link
          ref={ref as any}
          href={href}
          className={classes}
          {...(props as any)}
        >
          {children}
        </Link>
      );
    }

    // Default button rendering
    if (isMagnetic && !prefersReducedMotion) {
      return (
        <motion.button
          ref={(node) => {
            magnetic.ref.current = node;
            if (ref) {
              if (typeof ref === 'function') ref(node);
              else (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
            }
          }}
          style={{ x: magnetic.position.x, y: magnetic.position.y }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className={classes}
          disabled={isLoading}
          {...(props as any)}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-bounce bg-current rounded-full" />
              <span className="h-1.5 w-1.5 animate-bounce [animation-delay:0.2s] bg-current rounded-full" />
              <span className="h-1.5 w-1.5 animate-bounce [animation-delay:0.4s] bg-current rounded-full" />
            </span>
          ) : (
            children
          )}
        </motion.button>
      );
    }

    return (
      <button ref={ref} className={classes} disabled={isLoading || props.disabled} {...props}>
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-bounce bg-current rounded-full" />
            <span className="h-1.5 w-1.5 animate-bounce [animation-delay:0.2s] bg-current rounded-full" />
            <span className="h-1.5 w-1.5 animate-bounce [animation-delay:0.4s] bg-current rounded-full" />
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
