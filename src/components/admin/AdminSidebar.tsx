import React from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  Boxes,
  Percent,
  BarChart3,
  Settings,
  ShieldCheck,
} from 'lucide-react';

interface AdminSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, enabled: true },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, enabled: true },
    { id: 'customers', label: 'Customers', icon: Users, enabled: false },
    { id: 'products', label: 'Products', icon: Package, enabled: false },
    { id: 'inventory', label: 'Inventory', icon: Boxes, enabled: false },
    { id: 'discounts', label: 'Discounts', icon: Percent, enabled: false },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, enabled: false },
    { id: 'settings', label: 'Settings', icon: Settings, enabled: false },
  ];

  return (
    <aside className="w-60 bg-bg-card border-r border-border-muted flex flex-col justify-between min-h-screen flex-shrink-0 select-none">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-border-muted/60 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="text-base font-light tracking-[0.2em] font-mono text-text-primary uppercase">
              NOVAIRE
            </span>
            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 border border-border-muted text-text-secondary rounded-xs">
              OPS
            </span>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            if (!item.enabled) {
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between px-3 py-2 rounded-sm text-xs font-mono text-text-secondary/40 cursor-not-allowed group"
                  title="Coming Soon"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 stroke-[1.5]" />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-[8px] uppercase tracking-wider border border-border-muted/30 px-1 py-0.2">
                    Soon
                  </span>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-xs font-mono transition-colors cursor-pointer text-left ${
                  isActive
                    ? 'bg-bg-primary text-text-primary font-medium border-l-2 border-text-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 stroke-[1.5]" />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer System Info */}
      <div className="p-4 border-t border-border-muted/60 bg-bg-primary/40">
        <div className="flex items-center gap-2 text-text-secondary text-[10px] font-mono">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Operations v2.4 • Active</span>
        </div>
      </div>
    </aside>
  );
};
