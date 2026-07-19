'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, animate } from 'framer-motion';
import { X, Plus, Minus, Trash2, Gift, ShoppingBag, Sparkles, Tag, CheckCircle2 } from 'lucide-react';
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
      duration: 0.5,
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
    appliedPromo,
    setIsOpen,
    updateQuantity,
    removeFromCart,
    toggleGiftWrapping,
    applyPromoCode,
    removePromoCode,
    getCartSubtotal,
    getGiftWrappingTotal,
    getDiscountAmount,
    getFinalTotal,
    getFreeShippingProgress,
  } = useCartStore();

  const prefersReducedMotion = usePrefersReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const [promoInput, setPromoInput] = useState('');
  const [promoStatus, setPromoStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });

  // Calculate estimated delivery dates (3-5 days from today)
  const [deliveryDates, setDeliveryDates] = useState('');
  useEffect(() => {
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 3);
    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + 5);

    const minStr = minDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const maxStr = maxDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    setDeliveryDates(`${minStr} – ${maxStr}`);
  }, []);

  // Save active trigger element when opening and restore on close
  useEffect(() => {
    if (isOpen) {
      triggerElementRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      if (triggerElementRef.current) {
        triggerElementRef.current.focus();
      }
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key close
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
  const discount = getDiscountAmount();
  const finalTotal = getFinalTotal();
  const { remaining, progressPercent, isUnlocked } = getFreeShippingProgress();

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (res.success) {
      setPromoStatus({ type: 'success', message: res.message });
      setPromoInput('');
    } else {
      setPromoStatus({ type: 'error', message: res.message });
    }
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
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-neutral-950/20 backdrop-blur-xs z-[880] cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            ref={drawerRef}
            initial={!prefersReducedMotion ? { x: '100%' } : { opacity: 0 }}
            animate={!prefersReducedMotion ? { x: 0 } : { opacity: 1 }}
            exit={!prefersReducedMotion ? { x: '100%' } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] glass-drawer border-l border-border-muted z-[890] shadow-2xl flex flex-col font-sans"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-border-muted flex items-center justify-between bg-bg-primary">
              <h2 className="text-xs uppercase tracking-widest font-medium text-text-primary flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 stroke-[1.5]" />
                Shopping Bag ({cart.length})
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-neutral-100 transition-colors rounded-full cursor-pointer text-text-secondary hover:text-text-primary"
                aria-label="Close shopping bag"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Shipping Progress Bar Header */}
            {cart.length > 0 && (
              <div className="px-6 py-3.5 bg-neutral-50 border-b border-border-muted">
                <div className="flex justify-between items-center text-xs font-medium mb-1.5">
                  <span className="text-text-primary flex items-center gap-1.5">
                    {isUnlocked ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 stroke-[2]" />
                        <span className="text-emerald-700 font-medium">Complimentary Express Shipping unlocked</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5 text-accent stroke-[1.5]" />
                        <span>Add <span className="font-mono font-bold text-text-primary">{formatCurrency(remaining)}</span> more to unlock Complimentary Express Shipping</span>
                      </>
                    )}
                  </span>
                </div>
                <div className="w-full bg-neutral-200 h-1 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ease-out ${
                      isUnlocked ? 'bg-emerald-600' : 'bg-accent'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Scrollable Items list */}
            <div className="flex-grow overflow-y-auto px-6 py-6 space-y-6">
              {cart.length > 0 ? (
                <AnimatePresence initial={false}>
                  {cart.map((item) => {
                    const itemKey = `${item.product.id}-${item.selectedColor}-${item.selectedSize}`;
                    return (
                      <motion.div
                        key={itemKey}
                        layout={!prefersReducedMotion}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4 border-b border-border-muted/60 pb-6 overflow-hidden"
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
                              <h3 className="text-xs font-medium text-text-primary leading-snug">
                                <Link
                                  href={`/product/${item.product.slug}`}
                                  onClick={() => setIsOpen(false)}
                                  className="hover:underline"
                                >
                                  {item.product.name}
                                </Link>
                              </h3>
                              <span className="text-xs font-mono text-text-primary ml-3 font-semibold">
                                {formatCurrency(item.product.price * item.quantity)}
                              </span>
                            </div>
                            <p className="text-[11px] text-text-secondary mb-1">
                              Size: {item.selectedSize} | Color: {item.selectedColor}
                            </p>
                            <p className="text-[10px] text-text-secondary/70 italic">
                              Crafted from premium sustainable cotton blend
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            {/* Quantity Counter with animation */}
                            <div className="flex items-center border border-border-muted bg-bg-card">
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
                                className="p-1.5 hover:bg-neutral-100 transition-colors cursor-pointer text-text-secondary hover:text-text-primary"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3 stroke-[1.5]" />
                              </button>
                              <span className="px-3 text-xs font-mono text-text-primary min-w-[24px] text-center font-medium">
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
                                className="p-1.5 hover:bg-neutral-100 transition-colors cursor-pointer text-text-secondary hover:text-text-primary"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3 stroke-[1.5]" />
                              </button>
                            </div>

                            {/* Gift Wrap & Remove row */}
                            <div className="flex items-center gap-3">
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
                                className={`p-1.5 transition-colors cursor-pointer border ${
                                  item.giftWrapped
                                    ? 'border-accent text-accent bg-neutral-100'
                                    : 'border-transparent text-text-secondary hover:text-text-primary'
                                }`}
                                title="Add complimentary luxury gift packaging"
                                aria-label="Toggle gift wrap"
                              >
                                <Gift className="h-3.5 w-3.5 stroke-[1.5]" />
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
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              ) : (
                /* Luxury Empty Cart State */
                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                  <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mb-5 border border-border-muted/50">
                    <ShoppingBag className="h-7 w-7 text-text-secondary/60 stroke-[1.25]" />
                  </div>
                  <h3 className="text-xs uppercase tracking-widest font-semibold text-text-primary mb-2">
                    Your Shopping Bag is Empty
                  </h3>
                  <p className="text-xs text-text-secondary max-w-xs leading-relaxed mb-8">
                    Explore our timeless silhouettes engineered with precise tailoring and organic materials.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="w-full max-w-[220px]"
                  >
                    <Link href="/shop" className="block w-full">
                      Explore Collection
                    </Link>
                  </Button>
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="px-6 py-5 border-t border-border-muted bg-bg-card space-y-4">
                {/* Delivery Estimate Indicator */}
                <div className="text-[11px] text-text-secondary bg-neutral-50 px-3 py-2 border border-border-muted/50 flex justify-between items-center">
                  <span>Estimated Arrival Window</span>
                  <span className="font-medium text-text-primary font-mono">{deliveryDates}</span>
                </div>

                {/* Promo Code Input Section */}
                {!appliedPromo ? (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <div className="relative flex-grow">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          if (promoStatus.type !== 'idle') setPromoStatus({ type: 'idle', message: '' });
                        }}
                        placeholder="Invitation or Access Code"
                        className="w-full border border-border-muted bg-bg-primary px-3 py-2 text-xs text-text-primary uppercase tracking-wider placeholder:normal-case placeholder:tracking-normal placeholder:text-text-secondary/50 focus:outline-none focus:border-text-primary"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-text-primary text-bg-primary text-xs uppercase tracking-wider font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 px-3 py-2 border border-emerald-200">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Tag className="h-3.5 w-3.5 text-emerald-600 stroke-[1.5]" />
                      {appliedPromo.description} ({appliedPromo.code})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removePromoCode();
                        setPromoStatus({ type: 'idle', message: '' });
                      }}
                      className="text-xs hover:underline text-emerald-900 cursor-pointer font-mono"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {promoStatus.message && promoStatus.type === 'error' && (
                  <p className="text-xs text-red-500 font-mono" aria-live="polite">
                    {promoStatus.message}
                  </p>
                )}

                {/* Costs breakdown */}
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between text-xs text-text-secondary">
                    <span>Subtotal</span>
                    <span className="font-mono text-text-primary">
                      <AnimatedPrice value={subtotal} />
                    </span>
                  </div>

                  {giftWrapTotal > 0 && (
                    <div className="flex justify-between text-xs text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Gift className="h-3 w-3 stroke-[1.5]" /> Luxury Gift Packaging
                      </span>
                      <span className="font-mono text-text-primary">
                        <AnimatedPrice value={giftWrapTotal} />
                      </span>
                    </div>
                  )}

                  {discount > 0 && (
                    <div className="flex justify-between text-xs text-emerald-700 font-medium">
                      <span>Privilege Discount</span>
                      <span className="font-mono">
                        -<AnimatedPrice value={discount} />
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-xs text-text-secondary">
                    <span>Shipping</span>
                    <span className="font-mono text-text-primary">
                      {isUnlocked ? (
                        <span className="text-emerald-700 font-medium">COMPLIMENTARY</span>
                      ) : (
                        'Calculated at delivery'
                      )}
                    </span>
                  </div>

                  <div className="border-t border-border-muted/60 pt-2.5 flex justify-between text-sm font-semibold text-text-primary">
                    <span>Total</span>
                    <span className="font-mono">
                      <AnimatedPrice value={finalTotal} />
                    </span>
                  </div>
                </div>

                {/* Checkout & Continue shopping CTAs */}
                <div className="pt-2 flex flex-col gap-2">
                  <Button
                    onClick={() => setIsOpen(false)}
                    variant="primary"
                    className="w-full h-12"
                  >
                    <Link href="/checkout" className="block w-full text-center">
                      Proceed to Checkout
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
