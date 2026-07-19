import { create } from 'zustand';
import { CartItem } from '@/types';

export interface AppliedPromo {
  code: string;
  discountPercent?: number;
  flatDiscount?: number;
  description: string;
}

interface CartState {
  cart: CartItem[];
  isOpen: boolean;
  appliedPromo: AppliedPromo | null;
  setIsOpen: (isOpen: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  updateQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  toggleGiftWrapping: (productId: string, color: string, size: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  getCartSubtotal: () => number;
  getCartTotalItems: () => number;
  getGiftWrappingTotal: () => number;
  getDiscountAmount: () => number;
  getFinalTotal: () => number;
  getFreeShippingProgress: () => { threshold: number; remaining: number; progressPercent: number; isUnlocked: boolean };
}

const FREE_SHIPPING_THRESHOLD = 5000;

// Discreet/invitation campaign codes
const VALID_PROMO_CODES: Record<string, { discountPercent?: number; flatDiscount?: number; description: string }> = {
  NOVAIRE2026: { discountPercent: 15, description: '15% Invitation Privilege' },
  PRIVILEGE10: { discountPercent: 10, description: '10% Private Access' },
  LUXURY500: { flatDiscount: 500, description: '₹500 Atelier Loyalty Voucher' },
};

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],
  isOpen: false,
  appliedPromo: null,

  setIsOpen: (isOpen) => set({ isOpen }),

  addToCart: (newItem) =>
    set((state) => {
      const existingIndex = state.cart.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.selectedColor === newItem.selectedColor &&
          item.selectedSize === newItem.selectedSize
      );

      if (existingIndex > -1) {
        const updatedCart = [...state.cart];
        updatedCart[existingIndex].quantity += newItem.quantity;
        return { cart: updatedCart, isOpen: true };
      }

      return { cart: [...state.cart, newItem], isOpen: true };
    }),

  removeFromCart: (productId, color, size) =>
    set((state) => ({
      cart: state.cart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      ),
    })),

  updateQuantity: (productId, color, size, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      ),
    })),

  toggleGiftWrapping: (productId, color, size) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
          ? { ...item, giftWrapped: !item.giftWrapped }
          : item
      ),
    })),

  clearCart: () => set({ cart: [], appliedPromo: null }),

  applyPromoCode: (code: string) => {
    const formattedCode = code.trim().toUpperCase();
    const match = VALID_PROMO_CODES[formattedCode];
    if (match) {
      const promo: AppliedPromo = {
        code: formattedCode,
        discountPercent: match.discountPercent,
        flatDiscount: match.flatDiscount,
        description: match.description,
      };
      set({ appliedPromo: promo });
      return { success: true, message: `${match.description} applied.` };
    }
    return { success: false, message: 'Invalid invitation code.' };
  },

  removePromoCode: () => set({ appliedPromo: null }),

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
    return cart.reduce((acc, item) => acc + (item.giftWrapped ? 250.0 * item.quantity : 0), 0);
  },

  getDiscountAmount: () => {
    const { getCartSubtotal, appliedPromo } = get();
    const subtotal = getCartSubtotal();
    if (!appliedPromo) return 0;
    if (appliedPromo.discountPercent) {
      return Math.round((subtotal * appliedPromo.discountPercent) / 100);
    }
    if (appliedPromo.flatDiscount) {
      return Math.min(subtotal, appliedPromo.flatDiscount);
    }
    return 0;
  },

  getFinalTotal: () => {
    const { getCartSubtotal, getGiftWrappingTotal, getDiscountAmount } = get();
    const subtotal = getCartSubtotal();
    const giftWrap = getGiftWrappingTotal();
    const discount = getDiscountAmount();
    return Math.max(0, subtotal + giftWrap - discount);
  },

  getFreeShippingProgress: () => {
    const { getCartSubtotal } = get();
    const subtotal = getCartSubtotal();
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    return {
      threshold: FREE_SHIPPING_THRESHOLD,
      remaining,
      progressPercent,
      isUnlocked: remaining === 0,
    };
  },
}));
