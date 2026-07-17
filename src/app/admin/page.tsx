'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { KpiCard } from '@/components/admin/KpiCard';
import { OrderQueueTable } from '@/components/admin/OrderQueueTable';
import { ActivityFeed } from '@/components/admin/ActivityFeed';
import { OrderDetailsDrawer } from '@/components/admin/OrderDetailsDrawer';
import { CommandPaletteModal } from '@/components/admin/CommandPaletteModal';
import { orderService } from '@/services/orders/orderService';
import { Order } from '@/types';
import { formatCurrency } from '@/utils/formatCurrency';
import { RefreshCw, Download, Plus, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Load orders from service layer
  const loadOrders = useCallback(() => {
    const allOrders = orderService.getOrders();
    setOrders(allOrders);
    // Refresh selected order reference if drawer is open
    if (selectedOrder) {
      const refreshed = allOrders.find((o) => o.id === selectedOrder.id);
      if (refreshed) setSelectedOrder(refreshed);
    }
  }, [selectedOrder]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // Filter orders using service layer
  const filteredOrders = orderService.filterOrders(orders, {
    searchQuery,
    status: activeFilter,
  });

  // Calculate executive KPIs using service layer
  const kpiSummary = orderService.getKpiSummary(orders);
  const activities = orderService.getActivityFeed();

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex font-sans antialiased selection:bg-text-primary selection:text-bg-primary">
      {/* Sidebar Navigation */}
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Bar Header */}
        <AdminHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Executive Content Container */}
        <main className="p-6 md:p-8 space-y-8 max-w-[1700px] w-full mx-auto">
          {/* Section 1: Executive KPI Cards (Above the fold) */}
          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <h1 className="text-xs font-mono uppercase tracking-widest text-text-secondary font-medium">
                Executive Overview
              </h1>
              <span className="text-[10px] font-mono text-text-secondary/60">
                Live Data &bull; Auto-synced
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
              <KpiCard
                label="Today's Revenue"
                value={formatCurrency(kpiSummary.todayRevenue)}
                comparisonText="+14.2% vs yesterday"
                trend="up"
                miniTrendSparkline={[30, 45, 60, 50, 75, 80, 95]}
              />
              <KpiCard
                label="Today's Orders"
                value={`${kpiSummary.todayOrdersCount} Orders`}
                comparisonText="+2 new this hour"
                trend="up"
                miniTrendSparkline={[20, 35, 40, 55, 50, 65, 85]}
              />
              <KpiCard
                label="Pending Orders"
                value={`${kpiSummary.pendingOrdersCount} Unfulfilled`}
                comparisonText="Requires packing"
                trend="neutral"
                miniTrendSparkline={[60, 55, 50, 45, 40, 42, 40]}
              />
              <KpiCard
                label="Processing"
                value={`${kpiSummary.processingOrdersCount} In Progress`}
                comparisonText="Warehouse active"
                trend="up"
                miniTrendSparkline={[10, 25, 30, 40, 45, 50, 60]}
              />
              <KpiCard
                label="Delivered"
                value={`${kpiSummary.deliveredOrdersCount} Completed`}
                comparisonText="100% on-time rate"
                trend="up"
                miniTrendSparkline={[50, 60, 70, 75, 80, 85, 90]}
              />
              <KpiCard
                label="Conversion Rate"
                value={`${kpiSummary.conversionRate}%`}
                comparisonText="Above industry avg"
                trend="up"
                miniTrendSparkline={[3.1, 3.2, 3.0, 3.3, 3.4, 3.4, 3.5]}
              />
            </div>
          </section>

          {/* Section 2: Quick Actions Bar */}
          <section className="flex flex-wrap items-center justify-between gap-4 py-2 border-y border-border-muted/60">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-text-primary uppercase tracking-wider">
                Quick Actions:
              </span>
              <button
                type="button"
                onClick={() => orderService.exportOrdersToCSV(filteredOrders)}
                className="px-3 py-1.5 border border-border-muted bg-bg-card hover:bg-bg-card/80 text-xs font-mono text-text-primary rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV Report
              </button>
              <button
                type="button"
                onClick={loadOrders}
                className="px-3 py-1.5 border border-border-muted bg-bg-card hover:bg-bg-card/80 text-xs font-mono text-text-primary rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Sync Storefront
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>Tip: Press <kbd className="border border-border-muted px-1">⌘K</kbd> anytime for quick actions</span>
            </div>
          </section>

          {/* Section 3: Primary Split Content (65–70% Recent Orders Queue + 30–35% Activity Feed) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 65-70% Width: Recent Orders Queue */}
            <div className="lg:col-span-8 space-y-4">
              <OrderQueueTable
                orders={filteredOrders}
                selectedOrder={selectedOrder}
                onSelectOrder={(ord) => setSelectedOrder(ord)}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                searchQuery={searchQuery}
                onRefreshData={loadOrders}
              />
            </div>

            {/* 30-35% Width: Activity Feed */}
            <div className="lg:col-span-4 space-y-4">
              <ActivityFeed activities={activities} />
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-auto border-t border-border-muted py-6 px-8 text-center text-xs font-mono text-text-secondary flex justify-between items-center">
          <div>NOVAIRE Operations &bull; Executive Admin Workspace</div>
          <div className="flex gap-4">
            <Link href="/" target="_blank" className="hover:underline">Customer Storefront</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/privacy-policy" className="hover:underline">Privacy</Link>
          </div>
        </footer>
      </div>

      {/* Order Details Drawer */}
      <OrderDetailsDrawer
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onRefreshData={loadOrders}
      />

      {/* Command Palette Modal */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectAction={(action) => {
          if (action === 'orders') setActiveTab('orders');
        }}
      />
    </div>
  );
}
