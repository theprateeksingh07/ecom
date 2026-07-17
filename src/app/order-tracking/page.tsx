'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Truck, Check, ChevronRight, Package, ArrowRight, Search, Calendar } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';

const OrderTrackingContent: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderIdParam = searchParams.get('id') || '';
  const orders = useAuthStore((state) => state.orders);

  // States
  const [searchId, setSearchId] = useState(orderIdParam);
  const [activeOrder, setActiveOrder] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Find order if ID is in parameters
  useEffect(() => {
    if (orderIdParam) {
      const order = orders.find((o) => o.id.toLowerCase() === orderIdParam.trim().toLowerCase());
      if (order) {
        setActiveOrder(order);
        setErrorMessage('');
      } else {
        setActiveOrder(null);
        setErrorMessage(`No order found matching "${orderIdParam}". Please check your order ID.`);
      }
    } else {
      setActiveOrder(null);
      setErrorMessage('');
    }
  }, [orderIdParam, orders]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) {
      router.push(`/order-tracking?id=${searchId.trim().toUpperCase()}`);
    }
  };

  // Tracking stepper milestones
  const steps = [
    { key: 'placed', label: 'Order Placed', desc: 'Order submitted and verified' },
    { key: 'processing', label: 'Processing', desc: 'Garments packed and boxed' },
    { key: 'shipped', label: 'Shipped Out', desc: 'Dispatched with carrier' },
    { key: 'out-for-delivery', label: 'Out For Delivery', desc: 'On its way to your address' },
    { key: 'delivered', label: 'Delivered', desc: 'Package delivered at door' },
  ];

  // Helper to determine step status
  const getStepIndex = (status: string) => {
    return steps.findIndex((s) => s.key === status);
  };

  const activeStepIdx = activeOrder ? getStepIndex(activeOrder.status) : -1;

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-12 py-16 font-sans space-y-12">
      {/* Page Header */}
      <div className="text-center">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
          Delivery Logistics
        </span>
        <h1 className="text-3xl font-light text-text-primary tracking-tight mt-1">
          Track Your Order
        </h1>
        <p className="text-xs text-text-secondary leading-relaxed mt-2 max-w-md mx-auto">
          Monitor your package transit status. Enter your unique order code below.
        </p>
      </div>

      {/* Search Input bar */}
      <form onSubmit={handleTrackSubmit} className="max-w-md mx-auto border border-border-muted p-6 bg-bg-card space-y-4">
        <div className="relative">
          <Input
            label="Order Reference ID"
            placeholder="e.g. ORD-9872"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="pr-10"
          />
          <button
            type="submit"
            className="absolute right-3 bottom-3 p-2 text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            aria-label="Track order ID"
          >
            <Search className="h-4.5 w-4.5 stroke-[1.5]" />
          </button>
        </div>
      </form>

      {/* Error message */}
      {errorMessage && (
        <div className="text-center py-6 border border-red-200 bg-red-50 text-red-700 text-xs font-medium max-w-md mx-auto">
          {errorMessage}
        </div>
      )}

      {/* Active Order Details and Stepper Tracker */}
      {activeOrder && (
        <div className="space-y-10 animate-fade-in border border-border-muted p-6 sm:p-8 bg-bg-card">
          {/* Top summary row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-border-muted/50 pb-6 gap-4">
            <div>
              <span className="text-[9px] font-mono uppercase text-text-secondary">Tracking Number</span>
              <p className="text-sm font-mono font-bold text-text-primary">{activeOrder.trackingNumber}</p>
            </div>
            <div>
              <span className="text-[9px] font-mono uppercase text-text-secondary">Order ID</span>
              <p className="text-sm font-mono font-bold text-text-primary">{activeOrder.id}</p>
            </div>
            <div>
              <span className="text-[9px] font-mono uppercase text-text-secondary">Courier Speed</span>
              <p className="text-sm text-text-primary font-medium">
                {activeOrder.shipping === 0 ? 'Standard Shipping' : 'Express Delivery'}
              </p>
            </div>
          </div>

          {/* Stepper Timeline Visual */}
          <div className="py-4">
            <div className="relative flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 sm:gap-0">
              {/* Stepper line connecting dots */}
              <div className="hidden sm:block absolute left-4 right-4 top-4 h-[1.5px] bg-[#ECEAE6] z-0">
                <div
                  className="h-full bg-accent transition-all duration-500"
                  style={{ width: `${(activeStepIdx / (steps.length - 1)) * 100}%` }}
                />
              </div>

              {/* Steps mappings */}
              {steps.map((step, idx) => {
                const isCompleted = idx <= activeStepIdx;
                const isActive = idx === activeStepIdx;

                return (
                  <div key={step.key} className="flex sm:flex-col items-center gap-4 sm:gap-2 z-10 w-full sm:w-auto relative">
                    {/* Circle dot icon */}
                    <div
                      className={`h-8 w-8 rounded-full border flex items-center justify-center transition-all ${
                        isCompleted
                          ? 'bg-accent border-accent text-bg-primary shadow-[0_2px_10px_rgba(0,0,0,0.1)]'
                          : 'bg-bg-card border-border-muted text-text-secondary'
                      } ${isActive ? 'ring-4 ring-neutral-200' : ''}`}
                    >
                      {isCompleted ? (
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      ) : (
                        <span className="text-xs font-mono">{idx + 1}</span>
                      )}
                    </div>

                    {/* Step Labels */}
                    <div className="text-left sm:text-center">
                      <h4
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          isCompleted ? 'text-text-primary' : 'text-text-secondary/50'
                        }`}
                      >
                        {step.label}
                      </h4>
                      <p className="text-[10px] text-text-secondary leading-normal max-w-[120px] hidden sm:block mx-auto mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <hr className="border-border-muted/50" />

          {/* Detailed History log */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              Tracking Activity Logs
            </h3>

            <div className="relative border-l border-border-muted pl-4 ml-2 space-y-6">
              {[...activeOrder.trackingHistory].reverse().map((history, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline dot */}
                  <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-accent" />
                  <div>
                    <span className="text-[10px] font-mono text-text-secondary">{formatDate(history.date)}</span>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary mt-0.5">
                      {history.status.replace('-', ' ')}
                    </h4>
                    <p className="text-xs text-text-secondary leading-relaxed mt-0.5">
                      {history.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={
      <div className="max-w-xl mx-auto px-6 py-24 text-center font-sans">
        <span className="text-xs uppercase tracking-widest font-mono text-text-secondary animate-pulse">Loading Tracker</span>
      </div>
    }>
      <OrderTrackingContent />
    </Suspense>
  );
}
