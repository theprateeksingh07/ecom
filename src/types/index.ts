export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ColorSwatch {
  name: string;
  value: string; // hex value
  imageIndex: number; // links to index in product images array
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  images: string[];
  colors: ColorSwatch[];
  sizes: string[];
  category: string;
  badge?: 'new' | 'limited' | 'sale' | 'sold-out';
  fabric: string;
  care: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  fit: 'Slim Fit' | 'Regular Fit' | 'Oversized Fit';
  inStock: boolean;
  stockCount: number;
}

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
  giftWrapped?: boolean;
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
  isDefault: boolean;
}

export interface InternalNote {
  id: string;
  note: string;
  date: string;
  author: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: 'placed' | 'processing' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled';
  date: string;
  address: Address;
  paymentMethod: string;
  trackingNumber: string;
  internalNotes?: InternalNote[];
  trackingHistory: {
    status: 'placed' | 'processing' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled';
    date: string;
    description: string;
  }[];
}
