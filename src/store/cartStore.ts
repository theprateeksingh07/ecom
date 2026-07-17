import { create } from 'zustand';
import { CartItem } from '@/types';

interface CartState {
  cart: CartItem[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  updateQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  toggleGiftWrapping: (productId: string, color: string, size: string) => void;
  clearCart: () => void;
  getCartSubtotal: () => number;
  getCartTotalItems: () => number;
  getGiftWrappingTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
  
  addToCart: (newItem) => set((state) => {
    const existingIndex = state.cart.findIndex(
      (item) =>
        item.product.id === newItem.product.id &&
        item.selectedColor === newItem.selectedColor &&
        item.selectedSize === newItem.selectedSize
    );

    if (existingIndex > -1) {
      const updatedCart = [...state.cart];
      updatedCart[existingIndex].quantity += newItem.quantity;
      return { cart: updatedCart, isOpen: true }; // Open drawer on addition
    }

    return { cart: [...state.cart, newItem], isOpen: true };
  }),

  removeFromCart: (productId, color, size) => set((state) => ({
    cart: state.cart.filter(
      (item) =>
        !(item.product.id === productId &&
          item.selectedColor === color &&
          item.selectedSize === size)
    ),
  })),

  updateQuantity: (productId, color, size, quantity) => set((state) => ({
    cart: state.cart.map((item) =>
      item.product.id === productId &&
      item.selectedColor === color &&
      item.selectedSize === size
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    ),
  })),

  toggleGiftWrapping: (productId, color, size) => set((state) => ({
    cart: state.cart.map((item) =>
      item.product.id === productId &&
      item.selectedColor === color &&
      item.selectedSize === size
        ? { ...item, giftWrapped: !item.giftWrapped }
        : item
    ),
  })),

  clearCart: () => set({ cart: [] }),
  
  getCartSubtotal: () => {
    const { cart } = get();
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  },

  getCartTotalItems: () => {
    const { cart } = get();
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  },

  getGiftWrappingTotal: () => {
    const { cart } = get();
    // Flat rate ₹250 / packaging fee for gift wrap per item requested
    return cart.reduce((acc, item) => acc + (item.giftWrapped ? 250.00 * item.quantity : 0), 0);
  },
}));
