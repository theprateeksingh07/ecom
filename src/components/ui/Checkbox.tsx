'use client';

import React, { forwardRef } from 'react';
import { Check } from 'lucide-react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className = '', label, error, disabled, checked, defaultChecked, onChange, ...props }, ref) => {
    const checkboxId = props.id || `checkbox-${Math.random().toString(36).substring(2, 9)}`;

    return (
      <div className="flex flex-col mb-4">
        <label htmlFor={checkboxId} className="flex items-start gap-3 cursor-pointer select-none group">
          <div className="relative flex items-center justify-center mt-0.5">
            <input
              id={checkboxId}
              ref={ref}
              type="checkbox"
              disabled={disabled}
              checked={checked}
              defaultChecked={defaultChecked}
              onChange={onChange}
              className="peer sr-only"
              {...props}
            />
            <div
              className={`w-4 h-4 border border-border-muted bg-bg-card transition-all duration-200 peer-checked:bg-accent peer-checked:border-accent peer-focus-visible:ring-2 peer-focus-visible:ring-accent/30 group-hover:border-text-primary ${
                error ? 'border-red-500' : ''
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
            >
              <Check className="h-3.5 w-3.5 text-white stroke-[2.5] opacity-0 peer-checked:opacity-100 transition-opacity" />
            </div>
          </div>
          {label && (
            <span className="text-xs text-text-primary leading-relaxed font-sans group-hover:text-text-primary">
              {label}
            </span>
          )}
        </label>
        {error && (
          <div aria-live="polite">
            <span className="text-xs text-red-500 mt-1 font-mono block ml-7">{error}</span>
          </div>
        )}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';
