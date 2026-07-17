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
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col w-full font-sans select-none"
    >
      {/* Visual Frame */}
      <div className="aspect-[3/4] relative bg-bg-card border border-border-muted overflow-hidden mb-4">
        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-25 p-2 bg-bg-card border border-border-muted rounded-full text-text-primary hover:text-red-500 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.01)]"
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`h-3.5 w-3.5 stroke-[1.5] transition-fill duration-300 ${
              isInWishlist ? 'fill-red-500 text-red-500 stroke-red-500' : ''
            }`}
          />
        </button>

        {/* Status Badge */}
        {badge && (
          <div className="absolute top-3 left-3 z-20">
            <Badge variant={badge}>{badge}</Badge>
          </div>
        )}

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
                isHovered && !prefersReducedMotion ? 'scale-103 opacity-0' : 'scale-100 opacity-100'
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
                  isHovered ? 'scale-103 opacity-100' : 'scale-100 opacity-0'
                }`}
                unoptimized
              />
            </div>
          )}
        </Link>

        {/* Action Layer (Quick Add / Quick View) */}
        <div
          className={`absolute bottom-0 left-0 right-0 z-20 p-3 bg-gradient-to-t from-bg-primary/90 to-transparent flex gap-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          } ${prefersReducedMotion ? 'translate-y-0 duration-150' : ''}`}
        >
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!inStock}
            className="flex-1 bg-accent text-bg-primary text-[10px] uppercase font-mono tracking-widest py-2.5 flex items-center justify-center gap-1.5 hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <ShoppingBag className="h-3 w-3" />
            Quick Add
          </button>
          <button
            type="button"
            onClick={handleQuickView}
            className="bg-bg-card border border-border-muted text-text-primary p-2.5 hover:bg-bg-primary transition-colors cursor-pointer"
            title="Quick view product"
            aria-label="Quick view"
          >
            <Eye className="h-3.5 w-3.5 stroke-[1.5]" />
          </button>
        </div>
      </div>

      {/* Product Metadata & Swatches */}
      <div className="flex flex-col">
        {/* Top line: Category and Swatches */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            {category}
          </span>

          {/* Color Swatches */}
          {colors.length > 1 && (
            <div className="flex gap-1.5 items-center">
              {colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={(e) => handleColorChange(e, color.name, color.imageIndex)}
                  className={`h-2.5 w-2.5 rounded-full border transition-all cursor-pointer ${
                    selectedColor === color.name
                      ? 'ring-1 ring-accent ring-offset-1 border-transparent scale-110'
                      : 'border-neutral-300'
                  }`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom line: Title and Price */}
        <h4 className="text-sm font-medium text-text-primary hover:underline mb-1 leading-tight">
          <Link href={`/product/${slug}`}>{name}</Link>
        </h4>

        <div className="flex items-center gap-2 font-mono text-sm font-semibold">
          {originalPrice ? (
            <>
              <span className="text-text-primary">${price.toFixed(2)}</span>
              <span className="text-text-secondary/50 line-through font-normal text-xs">
                ${originalPrice.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-text-primary">${price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
};
export default ProductCard;
