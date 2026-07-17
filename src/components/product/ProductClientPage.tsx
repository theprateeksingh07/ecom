'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, Truck, Check, HelpCircle, Sparkles, Star, ChevronRight, Play, Plus, Minus, X } from 'lucide-react';
import { Product, CartItem, Review } from '@/types';
import { PRODUCTS, SIZE_CHART, FIT_GUIDE_TEXT } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useToastStore } from '@/store/toastStore';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Accordion } from '@/components/ui/Accordion';
import { ProductCard } from './ProductCard';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency } from '@/utils/formatCurrency';

interface ProductClientPageProps {
  product: Product;
}

export const ProductClientPage: React.FC<ProductClientPageProps> = ({ product }) => {
  const {
    id,
    name,
    price,
    originalPrice,
    description,
    details,
    images,
    colors,
    sizes,
    category,
    badge,
    fabric,
    care,
    rating,
    reviewCount,
    reviews,
    fit,
    inStock,
  } = product;

  const prefersReducedMotion = usePrefersReducedMotion();

  // Zustand Hooks
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isInWishlist = useWishlistStore((state) => state.isInWishlist(id));
  const addToast = useToastStore((state) => state.addToast);

  // States
  const [selectedColor, setSelectedColor] = useState(colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(sizes[0] || 'M');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(colors[0]?.imageIndex ?? 0);
  const [galleryTab, setGalleryTab] = useState<'image' | 'video' | '360'>('image');
  
  // 360 degree slider state
  const [rotationIdx, setRotationIdx] = useState(0);

  // Zoom magnifier states
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);

  // Size Chart overlay state
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Delivery Estimator States
  const [zipCode, setZipCode] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<string | null>(null);

  // Bundle checkboxes ("Frequently Bought Together")
  const bundleProduct = useMemo(() => {
    // Recommend a product of a different category
    return PRODUCTS.find((p) => p.id !== id && p.inStock) || PRODUCTS[0];
  }, [id]);
  const [isCurrentChecked, setIsCurrentChecked] = useState(true);
  const [isBundleChecked, setIsBundleChecked] = useState(true);

  // Sticky Buy Bar states
  const buyButtonRef = useRef<HTMLDivElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Recently Viewed States
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  // Monitor main buy button for sticky bottom bar reveal
  useEffect(() => {
    const handleScroll = () => {
      if (!buyButtonRef.current) return;
      const rect = buyButtonRef.current.getBoundingClientRect();
      // Show sticky bar if the main buy button is scrolled out of viewport
      setShowStickyBar(rect.bottom < 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update Recently Viewed in Local Storage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const stored = localStorage.getItem('novaire_recently_viewed');
    let viewedList: string[] = stored ? JSON.parse(stored) : [];

    // Filter out current product and prepend
    viewedList = [id, ...viewedList.filter((x) => x !== id)].slice(0, 4); // Keep last 4
    localStorage.setItem('novaire_recently_viewed', JSON.stringify(viewedList));

    // Resolve product objects
    const resolved = viewedList
      .map((pid) => PRODUCTS.find((p) => p.id === pid))
      .filter(Boolean) as Product[];
    setRecentlyViewed(resolved);
  }, [id]);

  // Color selection updates image preview
  const handleColorChange = (colorName: string, imageIndex: number) => {
    setSelectedColor(colorName);
    setActiveImageIdx(imageIndex);
  };

  // Image Magnifier hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  // ZIP Code Estimator Calculation
  const handleCalculateDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipCode.trim() || zipCode.length < 5) {
      addToast('Please enter a valid zip code.', 'error');
      return;
    }

    setIsCalculating(true);
    setDeliveryResult(null);

    setTimeout(() => {
      setIsCalculating(false);
      setDeliveryResult(
        `Standard Delivery (3-5 Days): FREE | Express Courier (Next Day): $15.00 | Cash on Delivery (COD) is available for ZIP code ${zipCode}.`
      );
    }, 1000);
  };

  // Add bundle to cart
  const handleAddBundle = () => {
    if (isCurrentChecked) {
      addToCart({
        product,
        selectedColor,
        selectedSize,
        quantity: 1,
      });
    }
    if (isBundleChecked && bundleProduct) {
      addToCart({
        product: bundleProduct,
        selectedColor: bundleProduct.colors[0]?.name || '',
        selectedSize: bundleProduct.sizes[0] || 'M',
        quantity: 1,
      });
    }
    addToast('Selected bundle items added to bag.', 'success');
  };

  // Add main product to cart
  const handleAddToCart = () => {
    if (!inStock) return;
    
    addToCart({
      product,
      selectedColor,
      selectedSize,
      quantity,
    });

    addToast(`${name} (${selectedColor} - Size ${selectedSize}) added to bag.`, 'success');
  };

  // Filter recommendations: items in same category, excluding current
  const recommendations = useMemo(() => {
    return PRODUCTS.filter((p) => p.id !== id).slice(0, 3);
  }, [id]);

  const bundleTotal = (isCurrentChecked ? price : 0) + (isBundleChecked ? bundleProduct.price : 0);

  return (
    <div className="w-full flex flex-col bg-bg-primary pb-24 font-sans">
      {/* Breadcrumbs */}
      <nav className="max-w-7xl mx-auto w-full px-6 sm:px-12 pt-8 text-[10px] font-mono uppercase tracking-widest text-text-secondary flex items-center gap-2">
        <Link href="/" className="hover:text-text-primary">Home</Link>
        <ChevronRight className="h-2.5 w-2.5" />
        <Link href="/shop" className="hover:text-text-primary">Shop</Link>
        <ChevronRight className="h-2.5 w-2.5" />
        <Link href={`/shop?category=${category}`} className="hover:text-text-primary">{category}</Link>
        <ChevronRight className="h-2.5 w-2.5 text-text-secondary/30" />
        <span className="text-text-primary truncate">{name}</span>
      </nav>

      {/* Main Product Panel layout */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4 sticky top-24">
          {/* Gallery Media Switcher Tabs */}
          <div className="flex gap-4 border-b border-border-muted pb-3 font-mono text-[10px] uppercase tracking-widest text-text-secondary">
            <button
              onClick={() => setGalleryTab('image')}
              className={`pb-1 cursor-pointer transition-colors ${
                galleryTab === 'image' ? 'text-text-primary font-semibold border-b border-text-primary' : 'hover:text-text-primary'
              }`}
            >
              Images
            </button>
            <button
              onClick={() => setGalleryTab('video')}
              className={`pb-1 cursor-pointer transition-colors ${
                galleryTab === 'video' ? 'text-text-primary font-semibold border-b border-text-primary' : 'hover:text-text-primary'
              }`}
            >
              Editorial Video
            </button>
            <button
              onClick={() => setGalleryTab('360')}
              className={`pb-1 cursor-pointer transition-colors ${
                galleryTab === '360' ? 'text-text-primary font-semibold border-b border-text-primary' : 'hover:text-text-primary'
              }`}
            >
              360° View
            </button>
          </div>

          {/* Main Media Visual Frame */}
          <div className="aspect-[3/4] relative bg-bg-card border border-border-muted overflow-hidden">
            {galleryTab === 'image' && (
              <div
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setShowZoom(true)}
                onMouseLeave={() => setShowZoom(false)}
                className="w-full h-full relative cursor-zoom-in"
              >
                <Image
                  src={images[activeImageIdx] || images[0]}
                  alt={name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                  unoptimized
                />
                
                {/* Magnifier glass hover panel */}
                {showZoom && !prefersReducedMotion && (
                  <div
                    className="absolute inset-0 z-30 pointer-events-none border border-border-muted"
                    style={{
                      backgroundImage: `url(${images[activeImageIdx]})`,
                      backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                      backgroundSize: '220%',
                      backgroundRepeat: 'no-repeat',
                    }}
                  />
                )}
              </div>
            )}

            {/* Mock Editorial Video Panel */}
            {galleryTab === 'video' && (
              <div className="w-full h-full relative bg-neutral-900 flex items-center justify-center text-white">
                <Image
                  src={images[0]}
                  alt={name}
                  fill
                  className="object-cover opacity-50"
                  unoptimized
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center z-10">
                  <div className="h-16 w-16 rounded-full border border-white flex items-center justify-center mb-4 bg-white/10 backdrop-blur-sm hover:scale-105 transition-transform cursor-pointer">
                    <Play className="h-6 w-6 text-white fill-white ml-1" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/80">
                    Editorial Studio B-Roll
                  </span>
                  <h4 className="text-lg font-light mt-1">
                    Heavy organic fabrics draped in concrete architecture
                  </h4>
                </div>
              </div>
            )}

            {/* Interactive 360 rotation slider simulation */}
            {galleryTab === '360' && (
              <div className="w-full h-full flex flex-col items-center justify-between p-6">
                <div className="w-full flex-grow relative">
                  <Image
                    src={images[rotationIdx % images.length]}
                    alt={`${name} rotate ${rotationIdx}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="w-full space-y-2 mt-4 z-20">
                  <input
                    type="range"
                    min="0"
                    max={images.length * 2}
                    value={rotationIdx}
                    onChange={(e) => setRotationIdx(parseInt(e.target.value))}
                    className="w-full accent-accent bg-border-muted h-[2px] cursor-pointer"
                  />
                  <div className="text-[9px] font-mono uppercase tracking-widest text-text-secondary text-center">
                    Drag slider to rotate item 360°
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Thumbnail list (Only shown for static image tab) */}
          {galleryTab === 'image' && images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-[3/4] relative bg-bg-card border overflow-hidden cursor-pointer ${
                    activeImageIdx === idx ? 'border-accent ring-1 ring-accent' : 'border-border-muted hover:border-text-primary'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${name} thumb ${idx}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Details & Options */}
        <div className="lg:col-span-5 space-y-8">
          {/* Top Line: Brand name & Wishlist */}
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary mb-1.5 block">
                NOVAIRE / Studios
              </span>
              <h1 className="text-3xl font-light text-text-primary tracking-tight">
                {name}
              </h1>
            </div>
            <button
              onClick={() => {
                toggleWishlist(product.id);
                addToast(
                  isInWishlist ? `${name} removed from wishlist.` : `${name} saved to wishlist.`,
                  'success'
                );
              }}
              className="p-3 border border-border-muted hover:bg-neutral-100 hover:text-red-500 transition-colors rounded-full cursor-pointer"
              title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={`h-4.5 w-4.5 stroke-[1.5] ${isInWishlist ? 'fill-red-500 text-red-500 stroke-red-500' : ''}`} />
            </button>
          </div>

          {/* Price Tag */}
          <div className="flex items-center gap-3 border-y border-border-muted py-4">
            <span className="text-2xl font-mono font-semibold text-text-primary">
              {formatCurrency(price)}
            </span>
            {originalPrice && (
              <span className="text-lg font-mono text-text-secondary/50 line-through font-normal">
                {formatCurrency(originalPrice)}
              </span>
            )}
            {badge && (
              <span className="bg-accent text-bg-primary text-[9px] uppercase font-mono tracking-widest px-2.5 py-1 ml-auto">
                {badge}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-text-secondary leading-relaxed">
            {description}
          </p>

          {/* Colors Selection Swatches */}
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-text-secondary font-medium">
              Color: <span className="text-text-primary">{selectedColor}</span>
            </span>
            <div className="flex gap-4">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => handleColorChange(color.name, color.imageIndex)}
                  className={`h-8 w-8 rounded-full border transition-all cursor-pointer ${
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

          {/* Sizes Selection List */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs uppercase tracking-widest text-text-secondary font-medium">
                Size: <span className="text-text-primary">{selectedSize}</span>
              </span>
              <button
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-[10px] font-mono uppercase tracking-widest text-text-secondary hover:text-text-primary hover:underline cursor-pointer"
              >
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[48px] h-12 border text-xs font-mono transition-colors cursor-pointer rounded-none ${
                    selectedSize === size
                      ? 'border-accent bg-accent text-bg-primary'
                      : 'border-border-muted hover:border-text-primary text-text-primary bg-bg-card'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Add to Bag */}
          <div ref={buyButtonRef} className="space-y-4 pt-2">
            <div className="flex gap-3">
              {/* Quantity */}
              <div className="flex items-center border border-border-muted bg-bg-card">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-neutral-100 transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5 text-text-secondary" />
                </button>
                <span className="px-5 text-sm font-mono text-text-primary">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-neutral-100 transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5 text-text-secondary" />
                </button>
              </div>

              {/* Add to bag button */}
              <Button
                onClick={handleAddToCart}
                disabled={!inStock}
                variant="primary"
                className="flex-grow flex items-center justify-center gap-2 font-sans py-4"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                {inStock ? 'Add to Bag' : 'Sold Out'}
              </Button>
            </div>
          </div>

          {/* Dynamic ZIP delivery Estimator */}
          <div className="border border-border-muted p-5 bg-bg-card space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-text-primary flex items-center gap-2">
              <Truck className="h-4 w-4 stroke-[1.5]" />
              Delivery Estimate Calculator
            </h3>
            <form onSubmit={handleCalculateDelivery} className="flex gap-2">
              <input
                type="text"
                maxLength={5}
                required
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 5-digit ZIP"
                className="flex-grow bg-bg-primary border border-border-muted px-4 py-2.5 text-xs font-mono text-text-primary focus:outline-none focus:border-text-primary"
              />
              <Button
                type="submit"
                variant="secondary"
                size="sm"
                isLoading={isCalculating}
                className="text-xs py-2 px-4"
              >
                Check
              </Button>
            </form>
            {deliveryResult && (
              <p className="text-xs text-text-secondary leading-relaxed font-medium">
                {deliveryResult}
              </p>
            )}
          </div>

          {/* Product Info Accordion Breakdown */}
          <div className="pt-2">
            <Accordion title="Fabric & Construction">
              <p className="mb-2"><strong>Composition:</strong> {fabric}</p>
              <ul className="list-disc list-inside space-y-1 mt-1">
                {details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Size & Silhouette Fit">
              <p className="mb-2"><strong>Fit style:</strong> {fit}</p>
              <p className="text-text-secondary leading-relaxed">
                {FIT_GUIDE_TEXT[fit] || 'Classic proportion fits true to size.'}
              </p>
            </Accordion>
            <Accordion title="Care Guide instructions">
              <ul className="list-disc list-inside space-y-1">
                {care.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Shipping & Returns Policy">
              <p className="leading-relaxed">
                We offer complimentary standard shipping on all domestic orders. Returns are accepted within 30 days of delivery on all unworn items in original packaging. Returns are processed free of charge.
              </p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Frequently Bought Together Bundle Row */}
      {bundleProduct && (
        <section className="max-w-7xl mx-auto w-full px-6 sm:px-12 mt-24 border-t border-border-muted pt-16 font-sans">
          <div className="mb-8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Bundle Purchase
            </span>
            <h2 className="text-xl font-light text-text-primary tracking-tight mt-1">
              Frequently Bought Together
            </h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-center justify-between border border-border-muted p-6 sm:p-8 bg-bg-card">
            {/* Visual Item list */}
            <div className="flex flex-wrap items-center gap-6 md:gap-8 flex-grow">
              {/* Item 1: Main Product */}
              <div className="flex items-center gap-4">
                <label className="cursor-pointer flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isCurrentChecked}
                    onChange={(e) => setIsCurrentChecked(e.target.checked)}
                    className="rounded-none border-border-muted text-accent focus:ring-accent h-4 w-4"
                  />
                  <div className="aspect-[1/1] w-16 h-16 relative border border-border-muted bg-bg-primary overflow-hidden flex-shrink-0">
                    <Image
                      src={images[0]}
                      alt={name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </label>
                <div>
                  <h4 className="text-xs font-semibold text-text-primary">{name}</h4>
                  <span className="text-xs font-mono text-text-secondary">${price.toFixed(2)}</span>
                </div>
              </div>

              <span className="text-text-secondary text-lg font-light hidden sm:inline">+</span>

              {/* Item 2: Recommended Accessory */}
              <div className="flex items-center gap-4">
                <label className="cursor-pointer flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isBundleChecked}
                    onChange={(e) => setIsBundleChecked(e.target.checked)}
                    className="rounded-none border-border-muted text-accent focus:ring-accent h-4 w-4"
                  />
                  <div className="aspect-[1/1] w-16 h-16 relative border border-border-muted bg-bg-primary overflow-hidden flex-shrink-0">
                    <Image
                      src={bundleProduct.images[0]}
                      alt={bundleProduct.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </label>
                <div>
                  <h4 className="text-xs font-semibold text-text-primary">{bundleProduct.name}</h4>
                  <span className="text-xs font-mono text-text-secondary">${bundleProduct.price.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Calculations and CTA */}
            <div className="flex flex-col items-center md:items-end gap-4 mt-6 md:mt-0 flex-shrink-0 w-full md:w-auto border-t md:border-t-0 border-border-muted pt-6 md:pt-0">
              <div className="text-center md:text-right">
                <span className="text-xs text-text-secondary block mb-0.5">Bundle Subtotal</span>
                <span className="text-xl font-mono font-semibold text-text-primary">
                  ${bundleTotal.toFixed(2)}
                </span>
              </div>
              <Button
                onClick={handleAddBundle}
                disabled={!isCurrentChecked && !isBundleChecked}
                variant="primary"
                size="sm"
                className="w-full md:w-auto text-xs"
              >
                Add Checked items to Bag
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Customer Reviews Section */}
      <section className="max-w-7xl mx-auto w-full px-6 sm:px-12 mt-24 border-t border-border-muted pt-16 font-sans">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Product Feedback
            </span>
            <h2 className="text-xl font-light text-text-primary tracking-tight mt-1">
              Customer Reviews ({reviewCount})
            </h2>
          </div>
          <div className="flex items-center gap-1.5 mt-2 sm:mt-0 text-text-primary font-semibold">
            <span className="text-sm">{rating.toFixed(1)}</span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 fill-current ${
                    i < Math.floor(rating) ? 'text-text-primary' : 'text-text-secondary/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="space-y-6 max-w-3xl">
            {reviews.map((rev) => (
              <div key={rev.id} className="border-b border-border-muted/50 pb-6 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-text-primary">{rev.userName}</span>
                    <span className="bg-neutral-100 text-[9px] font-mono tracking-widest px-2 py-0.5 text-text-secondary">
                      Verified Buyer
                    </span>
                  </div>
                  <span className="text-xs font-mono text-text-secondary">{rev.date}</span>
                </div>
                <div className="flex gap-0.5 mb-3 text-text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 fill-current ${
                        i < rev.rating ? 'text-text-primary' : 'text-text-secondary/20'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-text-secondary italic">No reviews yet for this product. Be the first to leave a review.</p>
        )}
      </section>

      {/* Product Recommendations */}
      <section className="max-w-7xl mx-auto w-full px-6 sm:px-12 mt-24 border-t border-border-muted pt-16 font-sans">
        <div className="mb-12">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Recommended studies
          </span>
          <h2 className="text-xl font-light text-text-primary tracking-tight mt-1">
            You May Also Like
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {recommendations.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Recently Viewed Panel */}
      {recentlyViewed.length > 1 && (
        <section className="max-w-7xl mx-auto w-full px-6 sm:px-12 mt-24 border-t border-border-muted pt-16 font-sans">
          <div className="mb-12">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              History
            </span>
            <h2 className="text-xl font-light text-text-primary tracking-tight mt-1">
              Recently Viewed
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {recentlyViewed
              .filter((p) => p.id !== id) // Exclude current product
              .map((p) => (
                <div key={p.id}>
                  <ProductCard product={p} />
                </div>
              ))}
          </div>
        </section>
      )}

      {/* SIZE GUIDE DRAWER OVERLAY */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSizeGuideOpen(false)}
              className="fixed inset-0 bg-neutral-900/10 backdrop-blur-xs z-[900] cursor-pointer"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] bg-bg-primary border-l border-border-muted p-8 overflow-y-auto z-[910] shadow-2xl flex flex-col font-sans"
            >
              <div className="flex items-center justify-between border-b border-border-muted pb-4 mb-6">
                <span className="text-xs uppercase tracking-widest font-semibold text-text-primary">
                  Size Guide & Chart
                </span>
                <button
                  onClick={() => setIsSizeGuideOpen(false)}
                  className="p-1 cursor-pointer"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              <div className="space-y-8 flex-grow">
                <div>
                  <h3 className="text-sm font-semibold mb-2 uppercase tracking-widest font-mono text-text-primary">Tops Size Chart</h3>
                  <table className="w-full text-xs font-mono text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border-muted text-text-secondary">
                        <th className="py-2">Size</th>
                        <th className="py-2">Chest</th>
                        <th className="py-2">Waist</th>
                        <th className="py-2">Sleeve</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_CHART.tops.map((row) => (
                        <tr key={row.size} className="border-b border-border-muted/50 text-text-primary">
                          <td className="py-2.5 font-bold">{row.size}</td>
                          <td className="py-2.5">{row.chest}</td>
                          <td className="py-2.5">{row.waist}</td>
                          <td className="py-2.5">{row.sleeve}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 uppercase tracking-widest font-mono text-text-primary">Trousers Size Chart</h3>
                  <table className="w-full text-xs font-mono text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border-muted text-text-secondary">
                        <th className="py-2">Size</th>
                        <th className="py-2">Waist</th>
                        <th className="py-2">Hips</th>
                        <th className="py-2">Inseam</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_CHART.pants.map((row) => (
                        <tr key={row.size} className="border-b border-border-muted/50 text-text-primary">
                          <td className="py-2.5 font-bold">{row.size}</td>
                          <td className="py-2.5">{row.waist}</td>
                          <td className="py-2.5">{row.hip}</td>
                          <td className="py-2.5">{row.inseam}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-bg-card border border-border-muted p-4 space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-text-primary flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" /> Fitting Advice
                  </h4>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    This silhouette is cut in our <strong>{fit}</strong> style. We recommend selecting your normal size for the intended drape, or sizing down if you prefer a closer, traditional fit.
                  </p>
                </div>
              </div>

              <Button
                onClick={() => setIsSizeGuideOpen(false)}
                variant="primary"
                className="w-full mt-6 text-xs"
              >
                Close size guide
              </Button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* STICKY ADD TO CART BAR */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-0 left-0 right-0 z-[400] bg-bg-card border-t border-border-muted shadow-2xl py-3 px-6 sm:px-12 flex items-center justify-between font-sans"
          >
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
              {/* Product Info preview */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="aspect-[1/1] w-10 h-10 relative border border-border-muted bg-bg-primary overflow-hidden flex-shrink-0 hidden sm:block">
                  <Image
                    src={images[0]}
                    alt={name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-semibold text-text-primary truncate">{name}</h4>
                  <p className="text-[10px] text-text-secondary truncate">
                    Size: {selectedSize} | Color: {selectedColor}
                  </p>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono font-bold text-text-primary">${price.toFixed(2)}</span>
                <Button
                  onClick={handleAddToCart}
                  disabled={!inStock}
                  variant="primary"
                  size="sm"
                  className="text-[10px] py-2.5 px-6 font-mono"
                >
                  Add to Bag
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default ProductClientPage;
