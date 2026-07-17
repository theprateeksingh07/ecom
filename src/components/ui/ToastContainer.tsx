'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useToastStore, Toast } from '@/store/toastStore';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore();
  const prefersReducedMotion = usePrefersReducedMotion();

  const icons = {
    success: <CheckCircle className="h-4 w-4 text-emerald-500 stroke-[2]" />,
    error: <AlertCircle className="h-4 w-4 text-red-500 stroke-[2]" />,
    info: <Info className="h-4 w-4 text-blue-500 stroke-[2]" />,
  };

  return (
    <div 
      className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none"
      role="live"
      aria-live="assertive"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout={!prefersReducedMotion ? 'position' : false}
            initial={!prefersReducedMotion ? { opacity: 0, y: -20, scale: 0.95 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={!prefersReducedMotion ? { opacity: 0, y: -10, scale: 0.95 } : { opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-bg-card border border-border-muted px-4 py-4 pointer-events-auto flex items-start gap-3 shadow-[0_4px_24px_rgba(0,0,0,0.02)] select-none font-sans"
          >
            <div className="flex-shrink-0 mt-0.5">{icons[toast.type]}</div>
            <div className="flex-grow">
              <p className="text-xs font-mono uppercase tracking-widest text-text-primary mb-0.5">
                {toast.type === 'success' ? 'Success' : toast.type === 'error' ? 'Notice' : 'Information'}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="flex-shrink-0 text-text-secondary/50 hover:text-text-primary transition-colors cursor-pointer"
              aria-label="Close notification"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
