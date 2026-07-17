import { create } from 'zustand';
import { Address, Order } from '@/types';

interface UserProfile {
  name: string;
  email: string;
  phone?: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  points: number;
}

interface AuthState {
  user: UserProfile | null;
  addresses: Address[];
  orders: Order[];
  login: (email: string, name?: string) => void;
  logout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addOrder: (order: Order) => void;
  updateOrderTracking: (orderId: string, status: Order['status'], description: string) => void;
  addInternalNote: (orderId: string, noteText: string) => void;
}

// Initial mock addresses for realistic account views
const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    name: 'Sarah Connor',
    street: '742 Evergreen Terrace',
    city: 'Springfield',
    state: 'OR',
    zip: '97477',
    country: 'United States',
    isDefault: true,
  },
  {
    id: 'addr-2',
    name: 'Sarah Connor',
    street: '120 Ocean Drive',
    city: 'Miami Beach',
    state: 'FL',
    zip: '33139',
    country: 'United States',
    isDefault: false,
  }
];

// Initial mock orders to simulate customer purchase history
const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9872',
    date: '2026-06-15T10:30:00Z',
    status: 'delivered',
    paymentMethod: 'Credit Card (ending in 4242)',
    address: INITIAL_ADDRESSES[0],
    subtotal: 7480.00,
    shipping: 0.00,
    discount: 500.00,
    total: 6980.00,
    trackingNumber: 'TRK-US98728192',
    items: [
      {
        product: {
          id: 'prod-1',
          slug: 'heavyweight-hoodie',
          name: 'Heavyweight Fleece Hoodie',
          price: 4990.00,
          description: 'Timeless oversized heavy fleece hoodie built for architectural draping.',
          details: ['450GSM Organic Cotton Fleece', 'Double-layered spacious hood', 'Kangaroo pocket', 'Pre-shrunk'],
          images: ['/images/products/hoodie_charcoal_front.png'],
          colors: [{ name: 'Warm Charcoal', value: '#2A2A2B', imageIndex: 0 }],
          sizes: ['M'],
          category: 'Sweaters',
          fabric: '100% Organic Heavyweight Cotton',
          care: ['Machine wash cold', 'Lay flat to dry', 'Iron medium'],
          rating: 4.8,
          reviewCount: 142,
          reviews: [],
          fit: 'Oversized Fit',
          inStock: true,
          stockCount: 12,
        },
        selectedColor: 'Warm Charcoal',
        selectedSize: 'M',
        quantity: 1,
      },
      {
        product: {
          id: 'prod-2',
          slug: 'organic-cotton-tshirt',
          name: 'Premium Heavyweight Tee',
          price: 2490.00,
          description: 'A structured, boxy silhouette t-shirt designed from heavy combed cotton.',
          details: ['280GSM Heavyweight cotton', 'Thick rib knit collar', 'Boxy drop-shoulder silhouette'],
          images: ['/images/products/tee_white_front.png'],
          colors: [{ name: 'Bone White', value: '#F4F2EE', imageIndex: 0 }],
          sizes: ['M'],
          category: 'T-Shirts',
          fabric: '100% Organic Combed Cotton',
          care: ['Machine wash cold', 'Tumble dry low'],
          rating: 4.9,
          reviewCount: 96,
          reviews: [],
          fit: 'Oversized Fit',
          inStock: true,
          stockCount: 42,
        },
        selectedColor: 'Bone White',
        selectedSize: 'M',
        quantity: 1,
      }
    ],
    trackingHistory: [
      { status: 'placed', date: '2026-06-15T10:30:00Z', description: 'Order received and confirmed' },
      { status: 'processing', date: '2026-06-15T14:15:00Z', description: 'Order packed and prepared for pickup' },
      { status: 'shipped', date: '2026-06-16T09:00:00Z', description: 'Shipped from distribution warehouse' },
      { status: 'out-for-delivery', date: '2026-06-18T08:12:00Z', description: 'Out for delivery' },
      { status: 'delivered', date: '2026-06-18T14:45:00Z', description: 'Delivered at front door. Signature received.' }
    ]
  }
];

export const useAuthStore = create<AuthState>((set) => ({
  user: {
    name: 'Sarah Connor',
    email: 'sarah.connor@cyberdyne.com',
    phone: '+1 (555) 019-9281',
    tier: 'Gold',
    points: 1250,
  },
  addresses: INITIAL_ADDRESSES,
  orders: INITIAL_ORDERS,

  login: (email, name = 'Valued Guest') => set({
    user: {
      name,
      email,
      phone: '+1 (555) 000-0000',
      tier: 'Bronze',
      points: 100,
    }
  }),

  logout: () => set({ user: null }),

  addAddress: (newAddr) => set((state) => {
    const id = `addr-${Date.now()}`;
    const newAddress: Address = {
      ...newAddr,
      id,
      isDefault: state.addresses.length === 0 ? true : newAddr.isDefault
    };

    let updatedAddresses = [...state.addresses];
    if (newAddress.isDefault) {
      updatedAddresses = updatedAddresses.map(addr => ({ ...addr, isDefault: false }));
    }
    updatedAddresses.push(newAddress);
    return { addresses: updatedAddresses };
  }),

  deleteAddress: (id) => set((state) => {
    const updated = state.addresses.filter(addr => addr.id !== id);
    // If we deleted the default address and there are addresses left, set the first one as default
    if (state.addresses.find(addr => addr.id === id)?.isDefault && updated.length > 0) {
      updated[0].isDefault = true;
    }
    return { addresses: updated };
  }),

  setDefaultAddress: (id) => set((state) => ({
    addresses: state.addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id,
    }))
  })),

  addOrder: (order) => set((state) => {
    // Add points for Gold tier (1 point per dollar spent)
    const pointsEarned = Math.floor(order.total);
    const updatedUser = state.user 
      ? { ...state.user, points: state.user.points + pointsEarned }
      : null;

    return {
      orders: [order, ...state.orders],
      user: updatedUser
    };
  }),

  updateOrderTracking: (orderId, status, description) => set((state) => ({
    orders: state.orders.map(order => {
      if (order.id === orderId) {
        const date = new Date().toISOString();
        return {
          ...order,
          status,
          trackingHistory: [
            ...order.trackingHistory,
            { status, date, description }
          ]
        };
      }
      return order;
    })
  })),

  addInternalNote: (orderId, noteText) => set((state) => ({
    orders: state.orders.map(order => {
      if (order.id === orderId) {
        const newNote = {
          id: `note-${Date.now()}`,
          note: noteText,
          date: new Date().toISOString(),
          author: 'Admin Operations'
        };
        return {
          ...order,
          internalNotes: [...(order.internalNotes || []), newNote]
        };
      }
      return order;
    })
  }))
}));
