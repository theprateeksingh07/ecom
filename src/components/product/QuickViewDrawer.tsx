'use client';

import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { useQuickViewStore } from '@/store/quickViewStore';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useToastStore } from '@/store/toastStore';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import Image from 'next/image';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export const QuickViewDrawer: React.FC = () => {
  const { isOpen, product, closeQuickView } = useQuickViewStore();
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(product?.id || ''));
  const addToast = useToastStore((state) => state.addToast);
  
  const prefersReducedMotion = usePrefersReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);

  // States
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Sync state with product on load
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name || '');
      setSelectedSize(product.sizes[0] || 'M');
      setActiveImageIdx(product.colors[0]?.imageIndex || 0);
      setQuantity(1);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  // Handle ESC close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeQuickView();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeQuickView]);

  if (!product) return null;

  const handleColorChange = (colorName: string, imageIndex: number) => {
    setSelectedColor(colorName);
    setActiveImageIdx(imageIndex);
  };

  const handleAddToCart = () => {
    if (!product.inStock) {
      addToast('This item is currently sold out.', 'error');
      return;
    }

    addToCart({
      product,
      selectedColor,
      selectedSize,
      quantity,
    });
    
    addToast(`${product.name} (${selectedColor} - Size ${selectedSize}) added to bag.`, 'success');
    closeQuickView();
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product.id);
    addToast(
      isInWishlist ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`,
      'success'
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-neutral-900/10 backdrop-blur-xs z-[880] cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            ref={drawerRef}
            initial={!prefersReducedMotion ? { x: '100%' } : { opacity: 0 }}
            animate={!prefersReducedMotion ? { x: 0 } : { opacity: 1 }}
            exit={!prefersReducedMotion ? { x: '100%' } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[540px] bg-bg-primary border-l border-border-muted z-[890] shadow-2xl flex flex-col font-sans"
            role="dialog"
            aria-modal="true"
            aria-label={`Quick View ${product.name}`}
          >
            {/* Header */}
            <div className="px-6 py-6 border-b border-border-muted flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                Quick Inspect
              </span>
              <button
                type="button"
                onClick={closeQuickView}
                className="p-1 hover:bg-neutral-100 transition-colors rounded-full cursor-pointer"
                aria-label="Close details view"
              >
                <X className="h-5 w-5 text-text-primary stroke-[1.5]" />
              </button>
            </div>

            {/* Scrollable Details */}
            <div className="flex-grow overflow-y-auto px-6 py-6 space-y-6">
              {/* Product Gallery Carousel */}
              <div className="aspect-[3/4] relative bg-bg-card border border-border-muted overflow-hidden">
                <Image
                  src={product.images[activeImageIdx] || product.images[0]}
                  alt={product.name}
                  fill
                  sizes="500px"
                  className="object-cover"
                  unoptimized
                />
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <Badge variant={product.badge}>{product.badge}</Badge>
                  </div>
                )}
              </div>

              {/* Title & Price */}
              <div>
                <h3 className="text-xl font-medium text-text-primary mb-1">
                  {product.name}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-mono font-semibold text-text-primary">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm font-mono text-text-secondary/50 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-text-secondary leading-relaxed">
                {product.description}
              </p>

              {/* Color Swatch Selectors */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-text-secondary font-medium">
                  Color: {selectedColor}
                </span>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => handleColorChange(color.name, color.imageIndex)}
                      className={`h-6 w-6 rounded-full border transition-all cursor-pointer ${
                        selectedColor === color.name
                          ? 'ring-1 ring-accent ring-offset-2 border-transparent scale-105'
                          : 'border-neutral-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                      aria-label={`Select color ${color.name}`}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selectors */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-text-secondary font-medium">
                  Size: {selectedSize}
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[40px] h-10 border text-xs font-mono transition-colors cursor-pointer rounded-none ${
                        selectedSize === size
                          ? 'border-accent bg-accent text-bg-primary'
                          : 'border-border-muted hover:border-text-primary'
                      }`}
                      aria-label={`Select size ${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-text-secondary font-medium">
                  Quantity
                </span>
                <div className="flex items-center border border-border-muted w-max">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-neutral-100 transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5 text-text-secondary" />
                  </button>
                  <span className="px-5 text-sm font-mono text-text-primary">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-neutral-100 transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5 text-text-secondary" />
                  </button>
                </div>
              </div>

              <hr className="border-border-muted" />

              {/* Bullet details */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-text-secondary font-medium">
                  Product Details
                </span>
                <ul className="list-disc list-inside text-xs text-text-secondary space-y-1.5 leading-relaxed">
                  <li>Fabrication: {product.fabric}</li>
                  <li>Fitting: {product.fit}</li>
                  {product.details.slice(0, 3).map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Add-to-cart */}
            <div className="px-6 py-6 border-t border-border-muted bg-bg-card flex gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                variant="primary"
                className="flex-grow flex items-center justify-center gap-2"
              >
                <ShoppingBag className="h-4 w-4" />
                {product.inStock ? 'Add to Bag' : 'Sold Out'}
              </Button>

              <button
                type="button"
                onClick={handleWishlistToggle}
                className="border border-border-muted p-4 hover:bg-bg-primary hover:text-red-500 transition-all cursor-pointer"
                title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
                aria-label="Wishlist"
              >
                <Heart className={`h-4 w-4 stroke-[1.5] ${isInWishlist ? 'fill-red-500 text-red-500 stroke-red-500' : ''}`} />
              </button>
            </div>

            {/* Link to full details */}
            <div className="px-6 pb-6 bg-bg-card text-center">
              <Link
                href={`/product/${product.slug}`}
                onClick={closeQuickView}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-medium text-text-secondary hover:text-text-primary transition-colors hover:underline"
              >
                View Full Details Page
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default QuickViewDrawer;
