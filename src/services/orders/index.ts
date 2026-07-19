import { Order } from '@/types';

export interface OrderRepository {
  createOrder(orderData: Partial<Order>): Promise<Order>;
  getOrderById(orderId: string): Promise<Order | null>;
  getOrdersForCustomer(customerEmail: string): Promise<Order[]>;
}

export class LocalOrderRepository implements OrderRepository {
  private orders: Order[] = [];

  async createOrder(orderData: Partial<Order>): Promise<Order> {
    const newOrder: Order = {
      id: orderData.id || `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
      status: orderData.status || 'processing',
      items: orderData.items || [],
      subtotal: orderData.subtotal || 0,
      shipping: orderData.shipping || 0,
      discount: orderData.discount || 0,
      total: orderData.total || 0,
      paymentMethod: orderData.paymentMethod || 'Credit Card',
      trackingNumber: `AWB-${Math.floor(10000000 + Math.random() * 90000000)}`,
      trackingHistory: [
        {
          status: 'processing',
          date: new Date().toISOString(),
          description: 'Order confirmed and handed to master tailoring warehouse.',
        },
      ],
      address: orderData.address || {
        id: 'addr-default',
        name: 'Alexander Vance',
        street: '124 Horizon Towers, Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        zip: '400050',
        country: 'India',
        isDefault: true,
      },
    };
    this.orders.push(newOrder);
    return newOrder;
  }

  async getOrderById(orderId: string): Promise<Order | null> {
    return this.orders.find((o) => o.id === orderId) || null;
  }

  async getOrdersForCustomer(customerEmail: string): Promise<Order[]> {
    return this.orders;
  }
}

export const activeOrderRepository: OrderRepository = new LocalOrderRepository();
