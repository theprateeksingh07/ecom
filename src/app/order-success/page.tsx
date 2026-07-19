'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, MapPin, Truck, Download, Share2, ArrowRight, Package, Clock, Check } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';
import { formatCurrency } from '@/utils/formatCurrency';
import { PRODUCTS } from '@/data/products';
import { Product } from '@/types';

const OrderSuccessContent: React.FC = () => {
  const searchParams = useSearchParams();
  const orderIdParam = searchParams.get('orderId') || searchParams.get('id') || 'ORD-89241';
  const orders = useAuthStore((state) => state.orders);
  const addToCart = useCartStore((state) => state.addToCart);

  const [copiedShare, setCopiedShare] = useState(false);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  // Find order or create realistic fallback order object
  const existingOrder = orders.find((o) => o.id === orderIdParam);

  const order = existingOrder || {
    id: orderIdParam,
    createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    status: 'processing' as const,
    subtotal: 12450,
    shipping: 0,
    discount: 0,
    total: 12450,
    paymentMethod: 'Credit Card (Visa ending in 8924)',
    address: {
      name: 'Alexander Vance',
      street: '124 Horizon Towers, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      zip: '400050',
      country: 'India',
    },
    items: [
      {
        product: PRODUCTS[0] || {
          id: 'p1',
          name: 'Heavyweight Oversized Organic Hoodie',
          slug: 'heavyweight-oversized-organic-hoodie',
          price: 6800,
          images: ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800'],
        },
        quantity: 1,
        selectedColor: 'Obsidian Black',
        selectedSize: 'L',
      },
      {
        product: PRODUCTS[1] || {
          id: 'p2',
          name: 'Structured Japanese Denim Overshirt',
          slug: 'structured-japanese-denim-overshirt',
          price: 5650,
          images: ['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800'],
        },
        quantity: 1,
        selectedColor: 'Raw Indigo',
        selectedSize: 'M',
      },
    ],
  };

  const recommendedProducts: Product[] = PRODUCTS.slice(2, 5);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  const handleQuickAdd = (p: Product) => {
    addToCart({
      product: p,
      quantity: 1,
      selectedColor: p.colors[0]?.name || 'Standard',
      selectedSize: p.sizes[0] || 'M',
    });
    setAddedProductId(p.id);
    setTimeout(() => setAddedProductId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary pt-10 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Calm Brand Confirmation Hero */}
        <div className="text-center flex flex-col items-center border-b border-border-muted pb-12">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-6">
            <CheckCircle2 className="h-8 w-8 text-emerald-600 stroke-[1.75]" />
          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary mb-2">
            Order Reference: <strong className="text-text-primary">{order.id}</strong>
          </span>

          <h1 className="text-2xl sm:text-4xl font-light uppercase tracking-widest text-text-primary mb-3">
            Thank you for choosing NOVAIRE
          </h1>

          <p className="text-sm text-text-secondary max-w-lg leading-relaxed font-sans mb-8">
            Your order has been received and is now being prepared with care by our master tailors.
            A confirmation receipt has been sent to your email.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button href={`/order-tracking?id=${order.id}`} variant="primary" size="md">
              Track Order Status
            </Button>
            <Button onClick={handlePrintInvoice} variant="outline" size="md" className="gap-2">
              <Download className="h-4 w-4 stroke-[1.5]" /> Download Invoice
            </Button>
            <button
              type="button"
              onClick={handleShare}
              className="px-4 py-2.5 border border-border-muted hover:border-text-primary text-xs uppercase tracking-wider font-medium flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Share2 className="h-4 w-4 stroke-[1.5]" />
              {copiedShare ? 'Link Copied!' : 'Share'}
            </button>
          </div>
        </div>

        {/* Estimated Delivery Timeline */}
        <div className="bg-bg-card border border-border-muted p-6 sm:p-8 space-y-6">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-4 flex justify-between items-center">
            <span>Estimated Delivery Timeline</span>
            <span className="text-[11px] font-mono text-text-secondary font-normal">Standard Carrier</span>
          </h2>

          <div className="grid grid-cols-4 gap-2 relative pt-2">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-mono text-xs z-10">
                <Check className="h-4 w-4 stroke-[2.5]" />
              </div>
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-wider">Order Placed</span>
              <span className="text-[10px] text-text-secondary font-mono">Today</span>
            </div>

            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-text-primary text-bg-primary flex items-center justify-center font-mono text-xs z-10 animate-pulse">
                <Package className="h-4 w-4 stroke-[1.5]" />
              </div>
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-wider">Preparing</span>
              <span className="text-[10px] text-text-secondary font-mono">In Progress</span>
            </div>

            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-neutral-200 text-text-secondary flex items-center justify-center font-mono text-xs z-10">
                <Truck className="h-4 w-4 stroke-[1.5]" />
              </div>
              <span className="text-[11px] font-medium text-text-secondary uppercase tracking-wider">Dispatched</span>
              <span className="text-[10px] text-text-secondary font-mono">Est. Tomorrow</span>
            </div>

            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-8 h-8 rounded-full bg-neutral-200 text-text-secondary flex items-center justify-center font-mono text-xs z-10">
                <Clock className="h-4 w-4 stroke-[1.5]" />
              </div>
              <span className="text-[11px] font-medium text-text-secondary uppercase tracking-wider">Delivered</span>
              <span className="text-[10px] text-text-secondary font-mono">Jul 22 - Jul 24</span>
            </div>
          </div>
        </div>

        {/* Order Details & Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Shipping & Payment Info */}
          <div className="space-y-6 bg-bg-card border border-border-muted p-6">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
              Delivery Particulars
            </h3>

            <div className="space-y-4 text-xs text-text-secondary leading-relaxed">
              <div className="flex gap-3 items-start">
                <MapPin className="h-4 w-4 text-text-primary flex-shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-text-primary mb-1">
                    Shipping Address
                  </h4>
                  <p className="text-text-primary font-medium">{order.address.name}</p>
                  <p>{order.address.street}</p>
                  <p>{order.address.city}, {order.address.state} {order.address.zip}</p>
                  <p>{order.address.country}</p>
                </div>
              </div>

              <div className="flex gap-3 items-start pt-2 border-t border-border-muted/50">
                <Truck className="h-4 w-4 text-text-primary flex-shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-text-primary mb-1">
                    Payment & Carrier
                  </h4>
                  <p>{order.paymentMethod}</p>
                  <p className="text-[11px] text-emerald-700 font-medium">Complimentary Carbon-Neutral Express Carrier</p>
                </div>
              </div>
            </div>
          </div>

          {/* Items Purchased List */}
          <div className="space-y-4 bg-bg-card border border-border-muted p-6">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
              Purchased Items ({order.items.length})
            </h3>

            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-3 items-center text-xs">
                  <div className="w-12 h-12 relative border border-border-muted bg-neutral-100 flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-medium text-text-primary leading-tight">{item.product.name}</h4>
                    <p className="text-[10px] text-text-secondary">
                      Size: {item.selectedSize} | Color: {item.selectedColor} | Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-mono font-medium text-text-primary">
                    {formatCurrency(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-border-muted pt-3 space-y-1.5 text-xs">
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal</span>
                <span className="font-mono text-text-primary">{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Shipping</span>
                <span className="font-mono text-emerald-700 font-medium">COMPLIMENTARY</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-text-primary pt-2 border-t border-border-muted/50">
                <span>Total Paid</span>
                <span className="font-mono">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected for You (Recommendations) */}
        <div className="pt-8 border-t border-border-muted space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                Curated Recommendations
              </span>
              <h2 className="text-lg uppercase tracking-widest font-light text-text-primary">
                Selected for You
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary flex items-center gap-1 font-medium"
            >
              More from the Collection <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {recommendedProducts.map((p) => (
              <div key={p.id} className="group border border-border-muted/60 p-4 bg-bg-card flex flex-col justify-between">
                <div>
                  <div className="aspect-[3/4] w-full relative bg-neutral-100 overflow-hidden mb-3">
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="300px"
                      className="object-cover group-hover:scale-103 transition-transform duration-500"
                      unoptimized
                    />
                  </div>
                  <h3 className="text-xs font-medium text-text-primary truncate mb-1">{p.name}</h3>
                  <p className="text-xs font-mono text-text-secondary">{formatCurrency(p.price)}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAdd(p)}
                  className="w-full mt-4 text-[11px]"
                >
                  {addedProductId === p.id ? 'Added to Bag ✓' : 'Add to Bag'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto px-6 py-24 text-center font-sans">
          <span className="text-xs uppercase tracking-widest font-mono text-text-secondary animate-pulse">
            Retrieving Receipt Particulars
          </span>
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
