import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SearchHistoryItem, YouTubeVideo } from '../types/youtube';
import { STORAGE_KEYS, MAX_SEARCH_HISTORY } from '../utils/constants';

interface SearchState {
  query: string;
  results: YouTubeVideo[];
  history: SearchHistoryItem[];
  isLoading: boolean;
  error: string | null;
  nextPageToken: string | null;
  hasMore: boolean;

  // Actions
  setQuery: (query: string) => void;
  setResults: (results: YouTubeVideo[]) => void;
  appendResults: (results: YouTubeVideo[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setNextPageToken: (token: string | null) => void;
  addToHistory: (query: string) => void;
  clearHistory: () => void;
  removeFromHistory: (id: string) => void;
  clearResults: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set, get) => ({
      query: '',
      results: [],
      history: [],
      isLoading: false,
      error: null,
      nextPageToken: null,
      hasMore: false,

      setQuery: query => set({ query }),

      setResults: results =>
        set({
          results,
          hasMore: results.length > 0,
        }),

      appendResults: results => {
        const currentResults = get().results;
        set({
          results: [...currentResults, ...results],
          hasMore: results.length > 0,
        });
      },

      setLoading: loading => set({ isLoading: loading }),

      setError: error => set({ error }),

      setNextPageToken: token =>
        set({
          nextPageToken: token,
          hasMore: !!token,
        }),

      addToHistory: query => {
        if (!query.trim()) return;

        const history = get().history;
        const newHistoryItem: SearchHistoryItem = {
          id: Date.now().toString(),
          query: query.trim(),
          timestamp: Date.now(),
        };

        // Remove duplicate if exists
        const filtered = history.filter(item => item.query !== query.trim());

        // Add to beginning and limit to MAX_SEARCH_HISTORY
        const newHistory = [newHistoryItem, ...filtered].slice(0, MAX_SEARCH_HISTORY);

        set({ history: newHistory });
      },

      clearHistory: () => set({ history: [] }),

      removeFromHistory: id => {
        const history = get().history;
        set({ history: history.filter(item => item.id !== id) });
      },

      clearResults: () =>
        set({
          results: [],
          nextPageToken: null,
          hasMore: false,
          error: null,
        }),
    }),
    {
      name: STORAGE_KEYS.SEARCH_HISTORY,
      partialize: state => ({
        history: state.history,
      }),
    }
  )
);
