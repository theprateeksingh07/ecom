'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log exception for error tracking adapters
    console.error('Unhandled route error boundary caught exception:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 font-sans space-y-6">
      <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
        500 / Server Exception
      </span>
      <h1 className="text-2xl sm:text-3xl font-light uppercase tracking-widest text-text-primary">
        An Unexpected Interrupt Occurred
      </h1>
      <p className="text-xs text-text-secondary max-w-md leading-relaxed mx-auto">
        We encountered a temporary processing interruption. Your cart and saved account items remain intact.
      </p>

      <div className="flex gap-4 pt-2">
        <Button onClick={() => reset()} variant="primary" className="gap-2 text-xs font-mono">
          <RefreshCw className="h-3.5 w-3.5 stroke-[1.5]" /> Reload Application
        </Button>
        <Button href="/" variant="outline" className="text-xs font-mono">
          Return Home
        </Button>
      </div>
    </div>
  );
}
