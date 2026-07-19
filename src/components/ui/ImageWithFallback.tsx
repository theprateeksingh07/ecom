'use client';

import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { ImageOff } from 'lucide-react';

export interface ImageWithFallbackProps extends Omit<ImageProps, 'onError'> {
  fallbackSrc?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackSrc = 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800',
  className = '',
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-neutral-100 ${className}`}>
      {!hasError ? (
        <Image
          src={imgSrc}
          alt={alt}
          onError={() => {
            if (fallbackSrc) {
              setImgSrc(fallbackSrc);
            }
            setHasError(true);
          }}
          className={className}
          {...props}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-100 text-text-secondary/50 p-4 font-sans text-center">
          <ImageOff className="h-6 w-6 stroke-[1.25] mb-1 text-text-secondary/40" />
          <span className="text-[9px] uppercase font-mono tracking-widest text-text-secondary/60">
            Image Unavailable
          </span>
        </div>
      )}
    </div>
  );
};
