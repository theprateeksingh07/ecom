'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, animate } from 'framer-motion';
import { X, Plus, Minus, Trash2, Gift, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { formatCurrency } from '@/utils/formatCurrency';

interface AnimatedPriceProps {
  value: number;
}

const AnimatedPrice: React.FC<AnimatedPriceProps> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }
    
    const controls = animate(displayValue, value, {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    });
    return () => controls.stop();
  }, [value, prefersReducedMotion]);

  return <span>{formatCurrency(displayValue)}</span>;
};

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeFromCart,
    toggleGiftWrapping,
    getCartSubtotal,
    getGiftWrappingTotal
  } = useCartStore();

  const prefersReducedMotion = usePrefersReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Stop body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, setIsOpen]);

  const subtotal = getCartSubtotal();
  const giftWrapTotal = getGiftWrappingTotal();
  const total = subtotal + giftWrapTotal;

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
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-neutral-900/10 backdrop-blur-xs z-[880] cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            ref={drawerRef}
            initial={!prefersReducedMotion ? { x: '100%' } : { opacity: 0 }}
            animate={!prefersReducedMotion ? { x: 0 } : { opacity: 1 }}
            exit={!prefersReducedMotion ? { x: '100%' } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] bg-bg-primary border-l border-border-muted z-[890] shadow-2xl flex flex-col font-sans"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Cart"
          >
            {/* Header */}
            <div className="px-6 py-6 border-b border-border-muted flex items-center justify-between">
              <h2 className="text-sm uppercase tracking-widest font-medium text-text-primary flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                Shopping Bag ({cart.length})
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-neutral-100 transition-colors rounded-full cursor-pointer"
                aria-label="Close cart drawer"
              >
                <X className="h-5 w-5 text-text-primary stroke-[1.5]" />
              </button>
            </div>

            {/* Scrollable Items list */}
            <div className="flex-grow overflow-y-auto px-6 py-6 space-y-6">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                    className="flex gap-4 border-b border-border-muted/50 pb-6 last:border-0 last:pb-0"
                  >
                    {/* Item Image */}
                    <div className="aspect-[1/1] w-20 h-20 relative bg-bg-card border border-border-muted overflow-hidden flex-shrink-0">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-0.5">
                          <h3 className="text-sm font-medium text-text-primary leading-tight">
                            <Link
                              href={`/product/${item.product.slug}`}
                              onClick={() => setIsOpen(false)}
                              className="hover:underline"
                            >
                              {item.product.name}
                            </Link>
                          </h3>
                          <span className="text-sm font-mono text-text-primary ml-4">
                            {formatCurrency(item.product.price * item.quantity)}
                          </span>
                        </div>
                        <p className="text-xs text-text-secondary mb-1">
                          Size: {item.selectedSize} | Color: {item.selectedColor}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-border-muted">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedColor,
                                item.selectedSize,
                                item.quantity - 1
                              )
                            }
                            className="p-1.5 hover:bg-neutral-100 transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3 text-text-secondary" />
                          </button>
                          <span className="px-3 text-xs font-mono text-text-primary">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedColor,
                                item.selectedSize,
                                item.quantity + 1
                              )
                            }
                            className="p-1.5 hover:bg-neutral-100 transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3 text-text-secondary" />
                          </button>
                        </div>

                        {/* Gift Wrap & Remove row */}
                        <div className="flex items-center gap-4">
                          {/* Gift Wrap Button */}
                          <button
                            type="button"
                            onClick={() =>
                              toggleGiftWrapping(
                                item.product.id,
                                item.selectedColor,
                                item.selectedSize
                              )
                            }
                            className={`p-1.5 transition-colors cursor-pointer rounded-none border ${
                              item.giftWrapped
                                ? 'border-accent text-accent bg-neutral-100'
                                : 'border-transparent text-text-secondary hover:text-text-primary'
                            }`}
                            title="Gift wrap this item"
                            aria-label="Toggle gift wrap"
                          >
                            <Gift className="h-3.5 w-3.5" />
                          </button>

                          {/* Delete Item Button */}
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(
                                item.product.id,
                                item.selectedColor,
                                item.selectedSize
                              )
                            }
                            className="p-1.5 text-text-secondary hover:text-red-600 transition-colors cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                /* Empty Cart State */
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="h-10 w-10 text-text-secondary/20 mb-4 stroke-[1]" />
                  <h3 className="text-sm uppercase tracking-widest font-semibold text-text-primary mb-1">
                    Your Bag is Empty
                  </h3>
                  <p className="text-xs text-text-secondary max-w-xs leading-relaxed mb-6">
                    Our essentials are waiting. Discover timeless silhouettes engineered with premium fabrics.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="w-full max-w-[200px]"
                  >
                    <Link href="/shop" className="block w-full">
                      Explore Shop
                    </Link>
                  </Button>
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="px-6 py-6 border-t border-border-muted bg-bg-card space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-text-secondary">
                    <span>Subtotal</span>
                    <span className="font-mono text-text-primary">
                      <AnimatedPrice value={subtotal} />
                    </span>
                  </div>
                  {giftWrapTotal > 0 && (
                    <div className="flex justify-between text-xs text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Gift className="h-3 w-3" /> Packaging Gift Wrap
                      </span>
                      <span className="font-mono text-text-primary">
                        <AnimatedPrice value={giftWrapTotal} />
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-text-secondary">
                    <span>Shipping</span>
                    <span className="font-mono uppercase text-text-primary text-[10px]">
                      Calculated next
                    </span>
                  </div>
                  <div className="border-t border-border-muted/50 my-2 pt-2 flex justify-between text-sm font-medium text-text-primary">
                    <span>Est. Total</span>
                    <span className="font-mono"><AnimatedPrice value={total} /></span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <Button
                    onClick={() => setIsOpen(false)}
                    variant="primary"
                    className="w-full"
                  >
                    <Link href="/checkout" className="block w-full text-center">
                      Checkout
                    </Link>
                  </Button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center py-2 text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary font-medium transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default CartDrawer;
