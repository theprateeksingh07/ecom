import { Product, CartItem, Order } from '@/types';

export function createMockProduct(overrides?: Partial<Product>): Product {
  return {
    id: `p-${Math.random().toString(36).substring(2, 7)}`,
    name: 'Heavyweight Oversized Hoodie',
    slug: 'heavyweight-oversized-hoodie',
    description: 'Crafted from 480gsm organic french terry cotton.',
    details: ['480gsm heavyweight cotton', 'Drop-shoulder silhouette'],
    price: 6800,
    category: 'Outerwear',
    images: ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800'],
    colors: [{ name: 'Obsidian Black', value: '#0A0A0A', imageIndex: 0 }],
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Organic Cotton',
    care: ['Machine wash cold', 'Lay flat to dry'],
    fit: 'Oversized Fit',
    inStock: true,
    stockCount: 15,
    rating: 4.9,
    reviewCount: 18,
    reviews: [],
    ...overrides,
  };
}

export function createMockCartItem(overrides?: Partial<CartItem>): CartItem {
  return {
    product: createMockProduct(),
    quantity: 1,
    selectedColor: 'Obsidian Black',
    selectedSize: 'L',
    giftWrapped: false,
    ...overrides,
  };
}

export function createMockOrder(overrides?: Partial<Order>): Order {
  const item = createMockCartItem();
  return {
    id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
    date: new Date().toISOString(),
    status: 'processing',
    items: [item],
    subtotal: item.product.price,
    shipping: 0,
    discount: 0,
    total: item.product.price,
    paymentMethod: 'Credit Card',
    trackingNumber: 'AWB-98421094',
    trackingHistory: [
      {
        status: 'processing',
        date: new Date().toISOString(),
        description: 'Order confirmed and tailoring underway.',
      },
    ],
    address: {
      id: 'addr-1',
      name: 'Alexander Vance',
      street: '124 Horizon Towers, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      zip: '400050',
      country: 'India',
      isDefault: true,
    },
    ...overrides,
  };
}
