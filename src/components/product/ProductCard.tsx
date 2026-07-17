'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useQuickViewStore } from '@/store/quickViewStore';
import { useToastStore } from '@/store/toastStore';
import { Badge } from '@/components/ui/Badge';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { motion } from 'framer-motion';
import { formatCurrency } from '@/utils/formatCurrency';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { id, slug, name, price, originalPrice, category, badge, images, colors, sizes, inStock } = product;

  // Active color swatch and image state
  const [selectedColor, setSelectedColor] = useState(colors[0]?.name || '');
  const [activeImageIndex, setActiveImageIndex] = useState(colors[0]?.imageIndex ?? 0);
  const [isHovered, setIsHovered] = useState(false);

  const prefersReducedMotion = usePrefersReducedMotion();

  // Zustand hooks
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(id));
  const addToCart = useCartStore((state) => state.addToCart);
  const openQuickView = useQuickViewStore((state) => state.openQuickView);
  const addToast = useToastStore((state) => state.addToast);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!inStock) {
      addToast('This item is currently sold out.', 'error');
      return;
    }

    // Flyer animation towards cart
    const imgElement = e.currentTarget.closest('.group')?.querySelector('img');
    const cartIconElement = document.querySelector('[aria-label="Open shopping cart"]');

    if (imgElement && cartIconElement && !prefersReducedMotion) {
      const imgRect = imgElement.getBoundingClientRect();
      const cartRect = cartIconElement.getBoundingClientRect();

      const flyer = document.createElement('img');
      flyer.src = primaryImage;
      flyer.style.position = 'fixed';
      flyer.style.left = `${imgRect.left}px`;
      flyer.style.top = `${imgRect.top}px`;
      flyer.style.width = `${imgRect.width}px`;
      flyer.style.height = `${imgRect.height}px`;
      flyer.style.zIndex = '9999';
      flyer.style.objectFit = 'cover';
      flyer.style.pointerEvents = 'none';
      flyer.style.transition = 'all 0.75s cubic-bezier(0.16, 1, 0.3, 1)';
      flyer.style.opacity = '0.75';

      document.body.appendChild(flyer);

      // Force reflow
      void flyer.offsetWidth;

      flyer.style.left = `${cartRect.left + 8}px`;
      flyer.style.top = `${cartRect.top + 8}px`;
      flyer.style.width = '12px';
      flyer.style.height = '12px';
      flyer.style.opacity = '0';
      flyer.style.transform = 'scale(0.15)';

      setTimeout(() => {
        flyer.remove();
      }, 750);
    }

    // Default to first size and selected color
    const defaultSize = sizes[0] || 'M';
    
    addToCart({
      product,
      selectedColor,
      selectedSize: defaultSize,
      quantity: 1,
    });
    
    addToast(`${name} (${selectedColor} - Size ${defaultSize}) added to bag.`, 'success');
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
    addToast(
      isInWishlist ? `${name} removed from wishlist.` : `${name} saved to wishlist.`,
      'success'
    );
  };

  const handleColorChange = (e: React.MouseEvent, colorName: string, imageIdx: number) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedColor(colorName);
    setActiveImageIndex(imageIdx);
  };

  // Determine hover alternate image. If product has at least 2 images, show alternate on hover.
  // Else show the active image.
  const primaryImage = images[activeImageIndex] || images[0];
  const hoverImage = images[(activeImageIndex + 1) % images.length] || primaryImage;

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={!prefersReducedMotion ? { y: -2 } : {}}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col w-full font-sans select-none border-t border-b border-border-muted/30 py-6 transition-colors"
    >
      {/* Visual Frame */}
      <div className="aspect-[3/4] relative bg-bg-card overflow-hidden w-full" style={{ perspective: '1000px' }}>
        {/* Link to detail */}
        <Link href={`/product/${slug}`} className="block w-full h-full">
          {/* Main Image */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={primaryImage}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isHovered && !prefersReducedMotion 
                  ? 'scale-103 brightness-[0.93] [transform:rotateX(1deg)_translateZ(4px)] opacity-0' 
                  : 'scale-100 opacity-100'
              }`}
              priority={badge === 'new'}
              unoptimized
            />
          </div>

          {/* Alternate Hover Image */}
          {!prefersReducedMotion && (
            <div className="absolute inset-0 w-full h-full pointer-events-none">
              <Image
                src={hoverImage}
                alt={`${name} alternative view`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isHovered 
                    ? 'scale-103 brightness-[0.93] [transform:rotateX(1deg)_translateZ(4px)] opacity-100' 
                    : 'scale-100 opacity-0'
                }`}
                unoptimized
              />
            </div>
          )}
        </Link>

        {/* Soft-fade Action Layer (Quick Add / Wishlist / View Details) */}
        <div
          className={`absolute inset-0 z-20 bg-neutral-950/25 backdrop-blur-[2px] flex flex-col items-center justify-end p-6 gap-2.5 transition-opacity duration-300 ${
            isHovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!inStock}
            className="w-full bg-[#FAFAF8] text-neutral-950 text-[10px] uppercase font-mono tracking-widest py-3 flex items-center justify-center gap-1.5 hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <ShoppingBag className="h-3 w-3" />
            Quick Add
          </button>
          
          <button
            type="button"
            onClick={handleWishlistToggle}
            className="w-full border border-[#FAFAF8] text-[#FAFAF8] text-[10px] uppercase font-mono tracking-widest py-3 flex items-center justify-center gap-1.5 hover:bg-[#FAFAF8]/10 transition-colors cursor-pointer"
            aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart className={`h-3 w-3 ${isInWishlist ? 'fill-[#FAFAF8]' : ''}`} />
            {isInWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}
          </button>

          <Link
            href={`/product/${slug}`}
            className="text-[10px] uppercase font-mono tracking-widest text-[#FAFAF8] hover:underline mt-1.5 transition-all text-center block"
          >
            View Details
          </Link>
        </div>

        {/* Status Badge */}
        {badge && (
          <div className="absolute top-4 left-4 z-10">
            <Badge variant={badge}>{badge}</Badge>
          </div>
        )}
      </div>

      {/* Product Metadata: Title & Price aligned perfectly on the same baseline */}
      <div className="flex flex-col pt-4">
        <div className="flex justify-between items-baseline mb-1">
          <h4 className="text-sm font-light text-text-primary hover:text-text-secondary transition-colors truncate pr-4">
            <Link href={`/product/${slug}`}>{name}</Link>
          </h4>
          <span className="text-xs font-mono text-text-primary font-medium flex-shrink-0">
            {formatCurrency(price)}
          </span>
        </div>

        {/* Color swatches displayed as bullet-separated text */}
        <div className="text-[10px] text-text-secondary uppercase tracking-[0.15em] font-mono leading-relaxed truncate">
          {colors.map((c) => c.name).join(' • ')}
        </div>
      </div>
    </motion.div>
  );
};
export default ProductCard;
