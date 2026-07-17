'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  isOpenInitial?: boolean;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  title,
  children,
  isOpenInitial = false,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(isOpenInitial);

  return (
    <div className={`border-b border-border-muted font-sans ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-sm uppercase tracking-wider text-text-primary text-left cursor-pointer select-none"
        aria-expanded={isOpen}
      >
        <span className="font-medium">{title}</span>
        <span className="text-text-secondary flex items-center justify-center">
          {isOpen ? (
            <Minus className="h-3.5 w-3.5 stroke-[1.5]" />
          ) : (
            <Plus className="h-3.5 w-3.5 stroke-[1.5]" />
          )}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-sm leading-relaxed text-text-secondary">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
