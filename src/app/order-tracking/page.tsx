'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Truck, Check, Package, Search, Copy, CheckCircle2, MapPin, Clock, ExternalLink } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const OrderTrackingContent: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderIdParam = searchParams.get('id') || searchParams.get('orderId') || '';
  const orders = useAuthStore((state) => state.orders);

  const [searchId, setSearchId] = useState(orderIdParam || 'ORD-89241');
  const [activeOrder, setActiveOrder] = useState<any | null>(null);
  const [copiedTracking, setCopiedTracking] = useState(false);

  // Lookup or generate dynamic tracking model
  useEffect(() => {
    const query = orderIdParam.trim().toUpperCase();
    if (query) {
      const found = orders.find((o) => o.id.toUpperCase() === query || o.trackingNumber?.toUpperCase() === query);
      if (found) {
        setActiveOrder(found);
      } else {
        // Generate dynamic realistic tracking data for search demo
        setActiveOrder({
          id: query.startsWith('ORD-') ? query : `ORD-${query}`,
          trackingNumber: `AWB-${Math.floor(10000000 + Math.random() * 90000000)}`,
          carrier: 'BlueDart Express Air',
          status: 'shipped',
          shipping: 0,
          estimatedDelivery: 'Jul 22 – Jul 24',
          origin: 'Atelier Logistics Hub, Mumbai',
          destination: 'Bandra West, Mumbai 400050',
          trackingHistory: [
            {
              date: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
              status: 'order-placed',
              location: 'NOVAIRE Online Flagship',
              description: 'Order confirmed and sent to master tailoring warehouse.',
            },
            {
              date: new Date(Date.now() - 3600000 * 24 * 1.5).toISOString(),
              status: 'processing',
              location: 'Warehouse Quality Hub, Mumbai',
              description: 'Item inspected, steam-pressed, and wrapped in protective linen.',
            },
            {
              date: new Date(Date.now() - 3600000 * 18).toISOString(),
              status: 'shipped',
              location: 'Regional Sorting Facility, Mumbai',
              description: 'Package handed to BlueDart Express Air carrier.',
            },
            {
              date: new Date(Date.now() - 3600000 * 6).toISOString(),
              status: 'in-transit',
              location: 'Outbound Sorting Facility, Airport Hub',
              description: 'Package departed sorting center in transit to destination facility.',
            },
          ],
        });
      }
    } else {
      // Default initial view
      setActiveOrder({
        id: 'ORD-89241',
        trackingNumber: 'AWB-98421094',
        carrier: 'BlueDart Express Air',
        status: 'shipped',
        shipping: 0,
        estimatedDelivery: 'Jul 22 – Jul 24',
        origin: 'Atelier Logistics Hub, Mumbai',
        destination: 'Bandra West, Mumbai 400050',
        trackingHistory: [
          {
            date: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
            status: 'order-placed',
            location: 'NOVAIRE Online Flagship',
            description: 'Order confirmed and sent to master tailoring warehouse.',
          },
          {
            date: new Date(Date.now() - 3600000 * 24 * 1.5).toISOString(),
            status: 'processing',
            location: 'Warehouse Quality Hub, Mumbai',
            description: 'Item inspected, steam-pressed, and wrapped in protective linen.',
          },
          {
            date: new Date(Date.now() - 3600000 * 18).toISOString(),
            status: 'shipped',
            location: 'Regional Sorting Facility, Mumbai',
            description: 'Package handed to BlueDart Express Air carrier.',
          },
          {
            date: new Date(Date.now() - 3600000 * 6).toISOString(),
            status: 'in-transit',
            location: 'Outbound Sorting Facility, Airport Hub',
            description: 'Package departed sorting center in transit to destination facility.',
          },
        ],
      });
    }
  }, [orderIdParam, orders]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) {
      router.push(`/order-tracking?id=${searchId.trim().toUpperCase()}`);
    }
  };

  const handleCopyTracking = () => {
    if (activeOrder?.trackingNumber) {
      navigator.clipboard.writeText(activeOrder.trackingNumber);
      setCopiedTracking(true);
      setTimeout(() => setCopiedTracking(false), 2500);
    }
  };

  const steps = [
    { key: 'order-placed', label: 'Placed' },
    { key: 'processing', label: 'Tailored & Boxed' },
    { key: 'shipped', label: 'In Transit' },
    { key: 'out-for-delivery', label: 'Out for Delivery' },
    { key: 'delivered', label: 'Delivered' },
  ];

  const currentStepIndex = activeOrder ? (activeOrder.status === 'shipped' || activeOrder.status === 'in-transit' ? 2 : 1) : 0;

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary pt-10 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Precision Logistics Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-light uppercase tracking-widest text-text-primary mt-1 mb-2">
            Shipment Tracking
          </h1>
          <p className="text-xs text-text-secondary leading-relaxed max-w-md mx-auto">
            Track your order journey in real-time with carbon-neutral delivery updates.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleTrackSubmit} className="max-w-xl mx-auto border border-border-muted p-6 bg-bg-card space-y-4">
          <div className="flex gap-3 items-end">
            <div className="flex-grow">
              <Input
                label="Order ID or Airway Bill Number"
                placeholder="e.g. ORD-89241 or AWB-98421094"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="mb-0"
              />
            </div>
            <Button type="submit" variant="primary" className="h-[46px] px-6 gap-2">
              <Search className="h-4 w-4 stroke-[1.5]" /> Track
            </Button>
          </div>
        </form>

        {/* Active Tracking Display */}
        {activeOrder && (
          <div className="space-y-8 border border-border-muted p-6 sm:p-8 bg-bg-card">
            {/* Top Info Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-border-muted pb-6 gap-4">
              <div>
                <span className="text-[10px] uppercase font-mono text-text-secondary block">Tracking AWB Code</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-sm font-mono font-bold text-text-primary">{activeOrder.trackingNumber}</span>
                  <button
                    type="button"
                    onClick={handleCopyTracking}
                    className="p-1 hover:bg-neutral-100 transition-colors text-text-secondary hover:text-text-primary cursor-pointer"
                    title="Copy tracking number"
                  >
                    <Copy className="h-3.5 w-3.5 stroke-[1.5]" />
                  </button>
                  {copiedTracking && <span className="text-[10px] text-emerald-700 font-mono">Copied!</span>}
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-text-secondary block">Carrier</span>
                <span className="text-xs font-semibold text-text-primary">{activeOrder.carrier}</span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-text-secondary block">Status</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-medium uppercase tracking-wider">
                  <Truck className="h-3.5 w-3.5 stroke-[1.5]" /> In Transit
                </span>
              </div>
            </div>

            {/* Visual Stepper */}
            <div className="py-4">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-text-primary mb-6">
                Shipment Milestone Progress
              </h3>

              <div className="grid grid-cols-5 gap-2 relative">
                {steps.map((s, idx) => {
                  const isDone = idx <= currentStepIndex;
                  const isCurrent = idx === currentStepIndex;

                  return (
                    <div key={s.key} className="flex flex-col items-center text-center space-y-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono transition-all ${
                          isDone
                            ? 'bg-text-primary text-bg-primary'
                            : 'bg-neutral-100 text-text-secondary border border-border-muted'
                        } ${isCurrent ? 'ring-4 ring-neutral-200' : ''}`}
                      >
                        {isDone ? <Check className="h-4 w-4 stroke-[2.5]" /> : idx + 1}
                      </div>
                      <span
                        className={`text-[11px] uppercase tracking-wider ${
                          isDone ? 'text-text-primary font-semibold' : 'text-text-secondary/50'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Estimated Delivery & Route Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-neutral-50 border border-border-muted/60 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-text-primary flex-shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <span className="text-text-secondary block">Estimated Delivery Window</span>
                  <span className="font-semibold text-text-primary font-mono">{activeOrder.estimatedDelivery}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-text-primary flex-shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <span className="text-text-secondary block">Destination</span>
                  <span className="font-semibold text-text-primary">{activeOrder.destination}</span>
                </div>
              </div>
            </div>

            {/* Detailed History Log */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
                Timestamped Event History
              </h3>

              <div className="relative border-l border-border-muted pl-6 ml-3 space-y-6">
                {activeOrder.trackingHistory.map((item: any, idx: number) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-text-primary ring-4 ring-bg-card" />
                    <div>
                      <span className="text-[10px] font-mono text-text-secondary">{formatDate(item.date)}</span>
                      <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mt-0.5">
                        {item.location}
                      </h4>
                      <p className="text-xs text-text-secondary leading-relaxed mt-0.5">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default function OrderTrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto px-6 py-24 text-center font-sans">
          <span className="text-xs uppercase tracking-widest font-mono text-text-secondary animate-pulse">
            Loading Tracker
          </span>
        </div>
      }
    >
      <OrderTrackingContent />
    </Suspense>
  );
}
