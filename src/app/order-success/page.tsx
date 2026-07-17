'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle2, ShoppingBag, MapPin, Truck, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';

const OrderSuccessContent: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get('id');
  const orders = useAuthStore((state) => state.orders);
  
  const order = orders.find((o) => o.id === orderId);

  // If order is not found, redirect to account dashboard after 5 seconds
  useEffect(() => {
    if (!orderId || !order) {
      const timer = setTimeout(() => {
        router.push('/account');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [orderId, order, router]);

  if (!orderId || !order) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center font-sans space-y-4">
        <h2 className="text-xl font-light text-text-primary uppercase tracking-wider">Resolving Checkout Receipt</h2>
        <p className="text-xs text-text-secondary leading-relaxed">
          Retrieving your order transaction details. If you are not redirected automatically, please visit your account dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-12 py-16 font-sans space-y-12">
      {/* Visual Success Confirmation Banner */}
      <div className="text-center flex flex-col items-center border-b border-border-muted pb-12">
        <CheckCircle2 className="h-12 w-12 text-emerald-500 stroke-[1.5] mb-4" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
          Checkout Completed
        </span>
        <h1 className="text-3xl sm:text-4xl font-light text-text-primary tracking-tight mt-1 mb-2">
          Thank you for your order
        </h1>
        <p className="text-sm text-text-secondary max-w-md leading-relaxed">
          Order <strong>{order.id}</strong> has been successfully placed. We sent a receipt with tracking particulars to your email.
        </p>

        <div className="flex gap-4 mt-8">
          <Button href={`/order-tracking?id=${order.id}`} variant="primary" className="text-xs font-mono py-2.5 px-6">
            Track Live Order
          </Button>
          <Button href="/shop" variant="outline" className="text-xs font-mono py-2.5 px-6">
            Continue Shopping
          </Button>
        </div>
      </div>

      {/* Grid: Delivery Info vs Order Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left: Details */}
        <div className="space-y-6">
          <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary border-b border-border-muted/50 pb-2">
            Shipping & Payment particulars
          </h3>

          <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
            {/* Delivery address */}
            <div className="flex gap-3 items-start">
              <MapPin className="h-4.5 w-4.5 text-text-primary stroke-[1.5] mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-1">
                  Delivery Address
                </h4>
                <p>{order.address.name}</p>
                <p>{order.address.street}</p>
                <p>{order.address.city}, {order.address.state} {order.address.zip}</p>
                <p>{order.address.country}</p>
              </div>
            </div>

            {/* Payment method */}
            <div className="flex gap-3 items-start">
              <ShoppingBag className="h-4.5 w-4.5 text-text-primary stroke-[1.5] mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-1">
                  Payment Method
                </h4>
                <p>{order.paymentMethod}</p>
              </div>
            </div>

            {/* Shipping Speed */}
            <div className="flex gap-3 items-start">
              <Truck className="h-4.5 w-4.5 text-text-primary stroke-[1.5] mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-1">
                  Shipping Mode
                </h4>
                <p>{order.shipping === 0 ? 'Standard Shipping (Free)' : `Express Overnight Courier ($${order.shipping.toFixed(2)})`}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Receipt Items list */}
        <div className="space-y-6 border border-border-muted p-6 bg-bg-card">
          <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary border-b border-border-muted/50 pb-2">
            Items Purchased
          </h3>

          <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
            {order.items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                className="flex gap-3 items-center"
              >
                <div className="aspect-[1/1] w-12 h-12 relative border border-border-muted bg-bg-primary overflow-hidden flex-shrink-0">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="text-xs font-semibold text-text-primary truncate">{item.product.name}</h4>
                  <p className="text-[9px] text-text-secondary truncate">
                    Size: {item.selectedSize} | Color: {item.selectedColor} | Qty: {item.quantity}
                  </p>
                </div>
                <span className="text-xs font-mono text-text-primary font-medium flex-shrink-0">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <hr className="border-border-muted/50" />

          {/* Pricing breakdown */}
          <div className="space-y-2 text-xs text-text-secondary leading-relaxed">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono text-text-primary">${order.subtotal.toFixed(2)}</span>
            </div>
            
            {order.shipping > 0 && (
              <div className="flex justify-between">
                <span>Shipping Courier</span>
                <span className="font-mono text-text-primary">${order.shipping.toFixed(2)}</span>
              </div>
            )}

            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount Promo</span>
                <span className="font-mono">-${order.discount.toFixed(2)}</span>
              </div>
            )}

            <div className="border-t border-border-muted/50 pt-3 mt-3 flex justify-between text-sm font-semibold text-text-primary">
              <span>Paid Total</span>
              <span className="font-mono text-lg">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="max-w-xl mx-auto px-6 py-24 text-center font-sans">
        <span className="text-xs uppercase tracking-widest font-mono text-text-secondary animate-pulse">Loading Invoice</span>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}
