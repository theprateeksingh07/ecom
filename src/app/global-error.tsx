'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF9F6] text-[#0A0A0A] font-sans flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
            Critical System Exception
          </span>
          <h1 className="text-2xl font-light uppercase tracking-widest">
            Application Interruption
          </h1>
          <p className="text-xs text-neutral-600 leading-relaxed">
            The storefront experienced an unrecoverable root layout crash.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 bg-[#0A0A0A] text-[#FAF9F6] text-xs font-mono uppercase tracking-widest cursor-pointer"
          >
            Reset Session State
          </button>
        </div>
      </body>
    </html>
  );
}
