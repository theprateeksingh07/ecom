import { Order } from '@/types';

export interface InternalNote {
  id: string;
  note: string;
  date: string;
  author: string;
}

export interface CustomerMetrics {
  totalOrders: number;
  totalSpend: number;
  customerSince: string;
}

export interface AdminOrderFilterOptions {
  searchQuery?: string;
  status?: string; // 'all' | 'today' | 'pending' | 'processing' | 'packed' | 'shipped' | 'delivered' | 'cancelled' | 'cod' | 'prepaid'
  paymentMethod?: string;
}

export interface KpiSummary {
  todayRevenue: number;
  monthRevenue: number;
  todayOrdersCount: number;
  pendingOrdersCount: number;
  processingOrdersCount: number;
  deliveredOrdersCount: number;
  conversionRate: number; // e.g. 3.4
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: 'order' | 'status' | 'customer' | 'payment';
  iconName: string;
}
