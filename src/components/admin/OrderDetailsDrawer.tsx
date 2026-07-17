import React, { useState, useEffect } from 'react';
import { Order } from '@/types';
import { StatusBadge } from './StatusBadge';
import { formatCurrency } from '@/utils/formatCurrency';
import { orderService } from '@/services/orders/orderService';
import { useAuthStore } from '@/store/authStore';
import {
  X,
  User,
  MapPin,
  CreditCard,
  ShoppingBag,
  Clock,
  MessageSquare,
  FileText,
  CheckCircle2,
  ChevronRight,
  Printer,
  Download,
  Lock,
} from 'lucide-react';
import Image from 'next/image';

interface OrderDetailsDrawerProps {
  order: Order | null;
  onClose: () => void;
  onRefreshData: () => void;
}

export const OrderDetailsDrawer: React.FC<OrderDetailsDrawerProps> = ({
  order,
  onClose,
  onRefreshData,
}) => {
  const [trackingNoteInput, setTrackingNoteInput] = useState('');
  const [internalNoteInput, setInternalNoteInput] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [saveNoteSuccess, setSaveNoteSuccess] = useState(false);

  const addInternalNoteStore = useAuthStore((state) => state.addInternalNote);

  // Keyboard shortcut Esc to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && order) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [order, onClose]);

  if (!order) return null;

  const stepperSteps: Array<Order['status']> = [
    'placed',
    'processing',
    'packed',
    'shipped',
    'out-for-delivery',
    'delivered',
  ];

  const currentStepIndex = stepperSteps.indexOf(order.status as Order['status']);

  const customerMetrics = orderService.getCustomerMetrics(order.address.name, [order]);

  const handleAdvanceStatus = (nextStatus: Order['status']) => {
    orderService.updateOrderStatus(
      order.id,
      nextStatus,
      trackingNoteInput.trim() || undefined
    );
    setTrackingNoteInput('');
    onRefreshData();
  };

  const handleAddInternalNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!internalNoteInput.trim()) return;

    setIsSavingNote(true);
    setTimeout(() => {
      addInternalNoteStore(order.id, internalNoteInput.trim());
      setInternalNoteInput('');
      setIsSavingNote(false);
      setSaveNoteSuccess(true);
      setTimeout(() => setSaveNoteSuccess(false), 2000);
      onRefreshData();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-[2px] flex justify-end animate-fadeIn select-none">
      <div
        className="w-full max-w-2xl bg-bg-card border-l border-border-muted h-full flex flex-col justify-between shadow-2xl overflow-y-auto transform transition-transform duration-280 ease-out"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-border-muted bg-bg-primary/50 flex items-center justify-between sticky top-0 z-20 backdrop-blur-md">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-base font-mono font-medium text-text-primary uppercase tracking-wider">
                Order {order.id}
              </h2>
              <StatusBadge status={order.status} />
            </div>
            <p className="text-xs text-text-secondary font-mono mt-0.5">
              Placed on {new Date(order.date).toLocaleString('en-IN')}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => orderService.printPackingSlip(order)}
              className="p-2 text-text-secondary hover:text-text-primary border border-border-muted bg-bg-card rounded-xs transition-colors cursor-pointer"
              title="Print Packing Slip"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-text-secondary hover:text-text-primary border border-border-muted bg-bg-card rounded-xs transition-colors cursor-pointer"
              aria-label="Close Order Workspace"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body - Operations Workspace */}
        <div className="p-6 space-y-6 flex-grow">
          {/* Forward-Only Status Stepper */}
          <div className="bg-bg-primary p-4 border border-border-muted rounded-xs space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="uppercase tracking-wider text-text-secondary font-medium">
                Fulfillment Stepper
              </span>
              <span className="text-[10px] text-text-secondary/70">Forward Progression Only</span>
            </div>

            <div className="flex items-center justify-between gap-1 overflow-x-auto py-2">
              {stepperSteps.map((step, idx) => {
                const isCompleted = idx <= currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                const canAdvance = idx === currentStepIndex + 1;

                return (
                  <React.Fragment key={step}>
                    <button
                      type="button"
                      disabled={!canAdvance}
                      onClick={() => handleAdvanceStatus(step)}
                      className={`flex flex-col items-center flex-1 min-w-[70px] p-2 border rounded-xs transition-all cursor-pointer disabled:cursor-not-allowed ${
                        isCurrent
                          ? 'border-text-primary bg-bg-card text-text-primary font-bold shadow-xs'
                          : isCompleted
                          ? 'border-emerald-600/30 bg-emerald-950/20 text-emerald-400'
                          : canAdvance
                          ? 'border-border-muted hover:border-text-primary text-text-primary bg-bg-card cursor-pointer'
                          : 'border-border-muted/30 opacity-40 text-text-secondary'
                      }`}
                    >
                      <span className="text-[9px] font-mono uppercase tracking-wider text-center">
                        {step.replace('-', ' ')}
                      </span>
                      {canAdvance && (
                        <span className="text-[8px] text-accent mt-1 uppercase tracking-widest font-mono">
                          Advance &rarr;
                        </span>
                      )}
                    </button>
                    {idx < stepperSteps.length - 1 && (
                      <div className="h-[1px] w-3 bg-border-muted flex-shrink-0" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Optional Customer Note Input for Status Update */}
            <div className="pt-2 border-t border-border-muted/40 flex gap-2">
              <input
                type="text"
                value={trackingNoteInput}
                onChange={(e) => setTrackingNoteInput(e.target.value)}
                placeholder="Attach customer-visible status note (e.g. Dispatched via BlueDart)..."
                className="flex-grow bg-bg-card border border-border-muted px-3 py-1.5 text-xs font-mono text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-text-primary rounded-xs"
              />
              {currentStepIndex < stepperSteps.length - 1 && (
                <button
                  type="button"
                  onClick={() => handleAdvanceStatus(stepperSteps[currentStepIndex + 1])}
                  className="bg-text-primary text-bg-primary px-3 py-1.5 text-xs font-mono uppercase font-semibold tracking-wider hover:bg-text-primary/90 transition-colors rounded-xs cursor-pointer"
                >
                  Advance Status
                </button>
              )}
            </div>
          </div>

          {/* Section: Customer Lifetime & Info */}
          <div className="border border-border-muted bg-bg-card p-4 rounded-xs space-y-3">
            <div className="flex items-center justify-between border-b border-border-muted/50 pb-2 text-xs font-mono uppercase tracking-wider text-text-secondary">
              <div className="flex items-center gap-2">
                <User className="h-3.5 w-3.5" />
                <span>Customer Profile</span>
              </div>
              <span className="text-[10px] text-text-secondary">Member since {customerMetrics.customerSince}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <div className="text-text-secondary text-[10px] uppercase">Name</div>
                <div className="text-text-primary font-medium">{order.address.name}</div>
                <div className="text-text-secondary text-[11px] mt-1">user@example.com</div>
                <div className="text-text-secondary text-[11px]">{order.address.phone || '+91 98765 43210'}</div>
              </div>

              <div className="bg-bg-primary p-3 border border-border-muted/40 rounded-xs space-y-1">
                <div className="text-[10px] text-text-secondary uppercase">Lifetime Metrics</div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total Orders:</span>
                  <span className="text-text-primary font-semibold">{customerMetrics.totalOrders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total Lifetime Spend:</span>
                  <span className="text-text-primary font-semibold">{formatCurrency(customerMetrics.totalSpend)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Shipping & Payment Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Shipping Address */}
            <div className="border border-border-muted bg-bg-card p-4 rounded-xs space-y-2 text-xs font-mono">
              <div className="flex items-center gap-2 border-b border-border-muted/50 pb-2 uppercase tracking-wider text-text-secondary">
                <MapPin className="h-3.5 w-3.5" />
                <span>Shipping Destination</span>
              </div>
              <div className="text-text-primary leading-relaxed">
                {order.address.street}<br />
                {order.address.city}, {order.address.state} {order.address.zip}<br />
                Phone: {order.address.phone || '+91 98765 43210'}
              </div>
              <div className="pt-2 text-[10px] text-text-secondary">
                Tracking #: <span className="text-text-primary font-medium">{order.trackingNumber}</span>
              </div>
            </div>

            {/* Payment Details */}
            <div className="border border-border-muted bg-bg-card p-4 rounded-xs space-y-2 text-xs font-mono">
              <div className="flex items-center gap-2 border-b border-border-muted/50 pb-2 uppercase tracking-wider text-text-secondary">
                <CreditCard className="h-3.5 w-3.5" />
                <span>Payment & Verification</span>
              </div>
              <div className="text-text-primary">
                Method: <span className="font-medium">{order.paymentMethod}</span>
              </div>
              <div className="text-text-secondary text-[11px]">
                Ref TRX: <span className="font-mono text-text-primary">TXN-{order.id.replace('ORD-', '')}98</span>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => alert('Invoice PDF generation triggered.')}
                  className="text-[10px] text-text-primary hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Download className="h-3 w-3" /> Download Official Invoice PDF
                </button>
              </div>
            </div>
          </div>

          {/* Section: Purchased Items Breakdown */}
          <div className="border border-border-muted bg-bg-card p-4 rounded-xs space-y-3">
            <div className="flex items-center justify-between border-b border-border-muted/50 pb-2 text-xs font-mono uppercase tracking-wider text-text-secondary">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Purchased Items ({order.items.length})</span>
              </div>
            </div>

            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-4 text-xs font-mono">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 relative border border-border-muted bg-bg-primary flex-shrink-0 overflow-hidden">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div>
                      <div className="font-medium text-text-primary">{item.product.name}</div>
                      <div className="text-[10px] text-text-secondary">
                        Variant: {item.selectedColor} / Size: {item.selectedSize} &bull; Qty: {item.quantity}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-medium text-text-primary">{formatCurrency(item.product.price * item.quantity)}</div>
                    <div className="text-[10px] text-text-secondary">{formatCurrency(item.product.price)} each</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border-muted/50 pt-3 flex justify-between text-xs font-mono font-semibold text-text-primary">
              <span>Order Grand Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>

          {/* Section: Dual Notes (Internal vs Customer-Visible) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Internal Team Notes */}
            <div className="border border-border-muted bg-bg-card p-4 rounded-xs space-y-3">
              <div className="flex items-center justify-between border-b border-border-muted/50 pb-2 text-xs font-mono uppercase tracking-wider text-text-secondary">
                <div className="flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Internal Team Notes</span>
                </div>
                {isSavingNote && <span className="text-[9px] text-amber-500 font-mono animate-pulse">Saving...</span>}
                {saveNoteSuccess && <span className="text-[9px] text-emerald-500 font-mono">Saved!</span>}
              </div>

              <form onSubmit={handleAddInternalNote} className="space-y-2">
                <textarea
                  rows={2}
                  value={internalNoteInput}
                  onChange={(e) => setInternalNoteInput(e.target.value)}
                  placeholder="Private internal team notes (not visible to customer)..."
                  className="w-full bg-bg-primary border border-border-muted p-2.5 text-xs font-mono text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-text-primary rounded-xs"
                />
                <button
                  type="submit"
                  disabled={!internalNoteInput.trim()}
                  className="bg-bg-primary text-text-primary border border-border-muted px-3 py-1 text-[10px] font-mono uppercase tracking-wider hover:bg-bg-card disabled:opacity-50 cursor-pointer rounded-xs"
                >
                  Save Internal Note
                </button>
              </form>

              {order.internalNotes && order.internalNotes.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-border-muted/40">
                  {order.internalNotes.map((note) => (
                    <div key={note.id} className="bg-bg-primary p-2 border border-border-muted/30 rounded-xs text-[11px] font-mono">
                      <div className="text-text-primary">{note.note}</div>
                      <div className="text-[9px] text-text-secondary mt-1">
                        By {note.author} &bull; {new Date(note.date).toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Timeline & Customer Tracking History */}
            <div className="border border-border-muted bg-bg-card p-4 rounded-xs space-y-3">
              <div className="flex items-center gap-1.5 border-b border-border-muted/50 pb-2 text-xs font-mono uppercase tracking-wider text-text-secondary">
                <Clock className="h-3.5 w-3.5" />
                <span>Order Event Timeline</span>
              </div>

              <div className="space-y-3 max-h-48 overflow-y-auto">
                {[...order.trackingHistory].reverse().map((event, idx) => (
                  <div key={idx} className="flex gap-3 text-xs font-mono">
                    <div className="mt-0.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-text-primary uppercase text-[10px] tracking-wider">
                        {event.status.replace('-', ' ')}
                      </div>
                      <div className="text-text-secondary text-[11px]">{event.description}</div>
                      <div className="text-[9px] text-text-secondary/60 mt-0.5">
                        {new Date(event.date).toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
