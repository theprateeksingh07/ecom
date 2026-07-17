import React from 'react';
import { Order } from '@/types';

interface StatusBadgeProps {
  status: Order['status'];
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const getStyles = () => {
    switch (status) {
      case 'placed':
        return {
          border: 'border-neutral-600/60 text-neutral-300 bg-neutral-900/30',
          dot: 'bg-neutral-400',
          label: 'Placed',
        };
      case 'processing':
        return {
          border: 'border-slate-600/60 text-slate-300 bg-slate-900/30',
          dot: 'bg-slate-400',
          label: 'Processing',
        };
      case 'packed':
        return {
          border: 'border-zinc-600/60 text-zinc-300 bg-zinc-900/30',
          dot: 'bg-zinc-400',
          label: 'Packed',
        };
      case 'shipped':
        return {
          border: 'border-indigo-600/60 text-indigo-300 bg-indigo-950/30',
          dot: 'bg-indigo-400',
          label: 'Shipped',
        };
      case 'out-for-delivery':
        return {
          border: 'border-amber-600/60 text-amber-300 bg-amber-950/30',
          dot: 'bg-amber-400',
          label: 'Out For Delivery',
        };
      case 'delivered':
        return {
          border: 'border-emerald-600/60 text-emerald-300 bg-emerald-950/30',
          dot: 'bg-emerald-400',
          label: 'Delivered',
        };
      case 'cancelled':
        return {
          border: 'border-rose-600/60 text-rose-300 bg-rose-950/30',
          dot: 'bg-rose-400',
          label: 'Cancelled',
        };
      default:
        return {
          border: 'border-neutral-600/60 text-neutral-300 bg-neutral-900/30',
          dot: 'bg-neutral-400',
          label: status,
        };
    }
  };

  const { border, dot, label } = getStyles();

  return (
    <span
      className={`inline-flex items-center h-6 px-2.5 border rounded-sm font-mono text-[9px] font-medium uppercase tracking-widest select-none ${border} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full mr-1.5 flex-shrink-0 ${dot}`} />
      {label}
    </span>
  );
};
