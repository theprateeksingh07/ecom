import { create } from 'zustand';

interface RecentlyViewedState {
  recentlyViewedIds: string[];
  addRecentlyViewed: (productId: string) => void;
  clearRecentlyViewed: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>((set) => ({
  recentlyViewedIds: [],

  addRecentlyViewed: (productId: string) =>
    set((state) => {
      const filtered = state.recentlyViewedIds.filter((id) => id !== productId);
      return { recentlyViewedIds: [productId, ...filtered].slice(0, 8) };
    }),

  clearRecentlyViewed: () => set({ recentlyViewedIds: [] }),
}));
