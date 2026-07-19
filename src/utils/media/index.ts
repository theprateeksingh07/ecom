export interface ImageVariantOptions {
  width: number;
  quality?: number;
  format?: 'webp' | 'avif' | 'jpeg';
  focalPoint?: { x: number; y: number };
}

export function getOptimizedImageUrl(src: string, options: ImageVariantOptions): string {
  if (!src) return '';
  if (src.includes('unsplash.com')) {
    const url = new URL(src);
    url.searchParams.set('w', options.width.toString());
    url.searchParams.set('q', (options.quality || 80).toString());
    url.searchParams.set('auto', 'format');
    if (options.focalPoint) {
      url.searchParams.set('fp-x', options.focalPoint.x.toString());
      url.searchParams.set('fp-y', options.focalPoint.y.toString());
    }
    return url.toString();
  }
  return src;
}
