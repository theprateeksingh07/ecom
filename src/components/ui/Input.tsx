'use client';

import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, type = 'text', ...props }, ref) => {
    const inputId = props.id || `input-${label ? label.replace(/\s+/g, '-').toLowerCase() : Math.random()}`;

    return (
      <div className="w-full flex flex-col font-sans mb-4">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs uppercase tracking-wider text-text-secondary mb-1.5 font-medium"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          type={type}
          className={`w-full bg-bg-card border ${
            error ? 'border-red-500 focus-visible:outline-red-500' : 'border-border-muted focus-visible:outline-accent'
          } px-4 py-3 text-sm text-text-primary rounded-none transition-colors duration-200 placeholder:text-text-secondary/50 focus:border-text-primary ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-red-500 mt-1 font-mono">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
