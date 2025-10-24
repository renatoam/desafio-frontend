import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { YouTubeUser, OAuthTokens } from '../types/youtube';
import { storage } from '../utils/localStorage';
import { STORAGE_KEYS } from '../utils/constants';

interface AuthState {
  user: YouTubeUser | null;
  tokens: OAuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: YouTubeUser | null) => void;
  setTokens: (tokens: OAuthTokens | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (user: YouTubeUser, tokens: OAuthTokens) => void;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: null,
      tokens: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      setUser: user =>
        set({
          user,
          isAuthenticated: !!user,
        }),

      setTokens: tokens => set({ tokens }),

      setLoading: loading => set({ isLoading: loading }),

      setError: error => set({ error }),

      login: (user, tokens) =>
        set({
          user,
          tokens,
          isAuthenticated: true,
          error: null,
        }),

      logout: () => {
        storage.remove(STORAGE_KEYS.AUTH_TOKEN);
        storage.remove(STORAGE_KEYS.USER_DATA);
        set({
          user: null,
          tokens: null,
          isAuthenticated: false,
          error: null,
        });
      },

      refreshToken: async () => {
        // TODO: Implement token refresh logic
        console.log('Token refresh not implemented yet');
      },
    }),
    {
      name: STORAGE_KEYS.AUTH_TOKEN,
      partialize: state => ({
        user: state.user,
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
