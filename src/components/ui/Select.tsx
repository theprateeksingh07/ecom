'use client';

import React, { forwardRef } from 'react';
import { ChevronDown, Loader2, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  helperText?: string;
  isValid?: boolean;
  isLoading?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = '', label, options, error, helperText, isValid, isLoading, disabled, value, defaultValue, ...props }, ref) => {
    const selectId = props.id || `select-${label ? label.replace(/\s+/g, '-').toLowerCase() : Math.random().toString(36).substring(2, 9)}`;

    const isFilled = value !== undefined ? Boolean(value) : Boolean(defaultValue);
    const isInvalid = Boolean(error);
    const isValidState = Boolean(isValid && !isInvalid);

    return (
      <div className="w-full flex flex-col font-sans mb-4">
        {label && (
          <label
            htmlFor={selectId}
            className="text-xs uppercase tracking-wider text-text-secondary mb-1.5 font-medium flex justify-between items-center"
          >
            <span>{label}</span>
            {isValidState && (
              <span className="text-[10px] text-emerald-600 font-mono flex items-center gap-1">
                <Check className="h-3 w-3 stroke-[2.5]" /> Valid
              </span>
            )}
          </label>
        )}
        <div className="relative flex items-center w-full">
          <select
            id={selectId}
            ref={ref}
            disabled={disabled || isLoading}
            value={value}
            defaultValue={defaultValue}
            aria-invalid={isInvalid ? 'true' : 'false'}
            aria-describedby={isInvalid ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined}
            className={`w-full bg-bg-card border text-sm text-text-primary px-4 py-3 rounded-none appearance-none cursor-pointer transition-all duration-200 focus:outline-none ${
              isInvalid
                ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/20'
                : isValidState
                ? 'border-emerald-600/70 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600/20'
                : isFilled
                ? 'border-text-primary/70 focus:border-text-primary focus:ring-1 focus:ring-text-primary/10'
                : 'border-border-muted focus:border-text-primary focus:ring-1 focus:ring-text-primary/10'
            } ${disabled ? 'opacity-50 bg-neutral-100 cursor-not-allowed' : ''} pr-10 ${className}`}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3 pointer-events-none text-text-secondary">
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin stroke-[1.5]" />
            ) : (
              <ChevronDown className="h-4 w-4 stroke-[1.5]" />
            )}
          </div>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {error ? (
            <span id={`${selectId}-error`} className="text-xs text-red-500 mt-1 font-mono block">
              {error}
            </span>
          ) : helperText ? (
            <span id={`${selectId}-helper`} className="text-xs text-text-secondary/70 mt-1 block">
              {helperText}
            </span>
          ) : null}
        </div>
      </div>
    );
  },
);

Select.displayName = 'Select';
