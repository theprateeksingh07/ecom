import { create } from 'zustand';

interface WishlistState {
  wishlist: string[]; // array of product ids
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  wishlist: [],
  
  toggleWishlist: (productId) => set((state) => {
    const isFavorited = state.wishlist.includes(productId);
    if (isFavorited) {
      return { wishlist: state.wishlist.filter((id) => id !== productId) };
    }
    return { wishlist: [...state.wishlist, productId] };
  }),

  isInWishlist: (productId) => {
    return get().wishlist.includes(productId);
  },

  clearWishlist: () => set({ wishlist: [] }),
}));
