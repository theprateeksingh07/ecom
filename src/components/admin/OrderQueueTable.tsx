import React, { useState, useEffect } from 'react';
import { Order } from '@/types';
import { StatusBadge } from './StatusBadge';
import { formatCurrency } from '@/utils/formatCurrency';
import { EmptyState } from './EmptyState';
import { orderService } from '@/services/orders/orderService';
import { Check, Download, Printer, ChevronRight, FileText } from 'lucide-react';

interface OrderQueueTableProps {
  orders: Order[];
  selectedOrder: Order | null;
  onSelectOrder: (order: Order) => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  searchQuery: string;
  onRefreshData: () => void;
}

export const OrderQueueTable: React.FC<OrderQueueTableProps> = ({
  orders,
  selectedOrder,
  onSelectOrder,
  activeFilter,
  setActiveFilter,
  searchQuery,
  onRefreshData,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [focusedRowIndex, setFocusedRowIndex] = useState<number>(0);

  const filterTabs = [
    { id: 'all', label: 'All' },
    { id: 'today', label: 'Today' },
    { id: 'pending', label: 'Pending' },
    { id: 'processing', label: 'Processing' },
    { id: 'packed', label: 'Packed' },
    { id: 'shipped', label: 'Shipped' },
    { id: 'delivered', label: 'Delivered' },
    { id: 'cancelled', label: 'Cancelled' },
    { id: 'cod', label: 'COD' },
    { id: 'prepaid', label: 'Prepaid' },
  ];

  // Handle Keyboard Up/Down/Enter navigation on table
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if inside an input or textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedRowIndex((prev) => (prev < orders.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedRowIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === 'Enter' && orders[focusedRowIndex]) {
        e.preventDefault();
        onSelectOrder(orders[focusedRowIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [orders, focusedRowIndex, onSelectOrder]);

  const toggleSelectAll = () => {
    if (selectedIds.length === orders.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(orders.map((o) => o.id));
    }
  };

  const toggleSelectOne = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBulkStatusChange = (status: Order['status']) => {
    selectedIds.forEach((id) => {
      orderService.updateOrderStatus(id, status, `Bulk status update to ${status}.`);
    });
    setSelectedIds([]);
    onRefreshData();
  };

  const handleBulkCSVExport = () => {
    const selectedOrdersList = orders.filter((o) => selectedIds.includes(o.id));
    orderService.exportOrdersToCSV(selectedOrdersList.length > 0 ? selectedOrdersList : orders);
  };

  const handlePrintSlip = (order: Order, e: React.MouseEvent) => {
    e.stopPropagation();
    orderService.printPackingSlip(order);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="bg-bg-card border border-border-muted rounded-sm flex flex-col justify-between select-none">
      {/* Header & Segmented Filter Controls */}
      <div className="p-4 border-b border-border-muted space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-mono uppercase tracking-widest font-medium text-text-primary">
              Recent Orders Queue
            </h2>
            <span className="text-[10px] font-mono border border-border-muted px-2 py-0.5 rounded-xs text-text-secondary">
              {orders.length} Total
            </span>
          </div>

          {/* Keyboard shortcut help note */}
          <span className="hidden lg:inline-block text-[10px] font-mono text-text-secondary/60">
            Use <kbd className="border border-border-muted px-1">↑</kbd> <kbd className="border border-border-muted px-1">↓</kbd> + <kbd className="border border-border-muted px-1">ENTER</kbd> to inspect
          </span>
        </div>

        {/* Segmented Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-text-primary text-bg-primary font-semibold'
                  : 'bg-bg-primary text-text-secondary hover:text-text-primary hover:bg-bg-primary/80 border border-border-muted/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bulk Action Bar (Appears when items are selected) */}
      {selectedIds.length > 0 && (
        <div className="bg-bg-primary px-4 py-2 border-b border-border-muted flex items-center justify-between text-xs font-mono text-text-primary animate-fadeIn">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-accent">{selectedIds.length} orders selected</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleBulkStatusChange('processing')}
              className="px-2.5 py-1 border border-border-muted bg-bg-card hover:bg-bg-card/80 text-[10px] uppercase tracking-wider rounded-xs cursor-pointer"
            >
              Mark Processing
            </button>
            <button
              type="button"
              onClick={() => handleBulkStatusChange('shipped')}
              className="px-2.5 py-1 border border-border-muted bg-bg-card hover:bg-bg-card/80 text-[10px] uppercase tracking-wider rounded-xs cursor-pointer"
            >
              Mark Shipped
            </button>
            <button
              type="button"
              onClick={handleBulkCSVExport}
              className="px-2.5 py-1 border border-border-muted bg-bg-card hover:bg-bg-card/80 text-[10px] uppercase tracking-wider rounded-xs flex items-center gap-1 cursor-pointer"
            >
              <Download className="h-3 w-3" />
              CSV Export
            </button>
          </div>
        </div>
      )}

      {/* Main Table Body */}
      {orders.length === 0 ? (
        <div className="p-6">
          <EmptyState
            type={searchQuery ? 'no-search' : 'no-pending'}
            onReset={() => setActiveFilter('all')}
          />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-muted text-[10px] font-mono uppercase tracking-widest text-text-secondary bg-bg-primary/50">
                <th className="py-3 px-4 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === orders.length && orders.length > 0}
                    onChange={toggleSelectAll}
                    className="cursor-pointer accent-text-primary"
                  />
                </th>
                <th className="py-3 px-4 font-normal">Customer</th>
                <th className="py-3 px-4 font-normal">Order ID</th>
                <th className="py-3 px-4 font-normal">Amount</th>
                <th className="py-3 px-4 font-normal">Payment</th>
                <th className="py-3 px-4 font-normal">Status</th>
                <th className="py-3 px-4 font-normal">Date</th>
                <th className="py-3 px-4 text-right font-normal">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-muted/40 text-xs font-mono">
              {orders.map((order, index) => {
                const isSelected = selectedOrder?.id === order.id;
                const isChecked = selectedIds.includes(order.id);
                const isKeyboardFocused = focusedRowIndex === index;

                return (
                  <tr
                    key={order.id}
                    onClick={() => onSelectOrder(order)}
                    className={`transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-bg-primary border-l-2 border-text-primary'
                        : isKeyboardFocused
                        ? 'bg-bg-primary/70'
                        : 'hover:bg-bg-primary/40'
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => toggleSelectOne(order.id, e as unknown as React.MouseEvent)}
                        className="cursor-pointer accent-text-primary"
                      />
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="h-7 w-7 rounded-full bg-bg-primary border border-border-muted flex items-center justify-center text-[10px] font-medium text-text-primary flex-shrink-0">
                          {getInitials(order.address.name)}
                        </div>
                        <div className="truncate max-w-[140px]">
                          <div className="font-medium text-text-primary truncate">{order.address.name}</div>
                          <div className="text-[10px] text-text-secondary truncate">{order.items.length} item(s)</div>
                        </div>
                      </div>
                    </td>

                    {/* Order ID */}
                    <td className="py-3.5 px-4 font-medium text-text-primary font-mono">{order.id}</td>

                    {/* Amount */}
                    <td className="py-3.5 px-4 font-medium text-text-primary font-mono">
                      {formatCurrency(order.total)}
                    </td>

                    {/* Payment Method */}
                    <td className="py-3.5 px-4 text-text-secondary text-[11px] truncate max-w-[110px]">
                      {order.paymentMethod}
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4">
                      <StatusBadge status={order.status} />
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-text-secondary text-[11px]">
                      {new Date(order.date).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={(e) => handlePrintSlip(order, e)}
                          title="Print Packing Slip"
                          className="p-1 text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                        >
                          <Printer className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectOrder(order)}
                          title="Inspect Order Workspace"
                          className="p-1 text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
