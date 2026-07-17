import { create } from 'zustand';

interface SearchState {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  query: string;
  setQuery: (query: string) => void;
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  trendingSearches: string[];
}

export const useSearchStore = create<SearchState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen, query: '' }), // reset query on toggle
  query: '',
  setQuery: (query) => set({ query }),
  recentSearches: ['Oversized Hoodie', 'Tailored Trousers', 'Linen Shirt'],
  trendingSearches: ['Fleece Sweatshirts', 'Minimalist Packing', 'Heavyweight Tee', 'Summer Linen'],
  
  addRecentSearch: (term) => set((state) => {
    const cleanedTerm = term.trim();
    if (!cleanedTerm) return {};
    
    const filtered = state.recentSearches.filter((s) => s.toLowerCase() !== cleanedTerm.toLowerCase());
    return {
      recentSearches: [cleanedTerm, ...filtered].slice(0, 5) // keep last 5
    };
  }),

  clearRecentSearches: () => set({ recentSearches: [] }),
}));
