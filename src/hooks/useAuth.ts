import { useCallback } from 'react';
import { useAuthStore } from '../store/authStore';
import { getAuthorizationUrl, getUserProfile, revokeToken } from '../api/youtube';

/**
 * Hook for authentication
 */
export const useAuth = () => {
  const { user, tokens, isAuthenticated, isLoading, error } = useAuthStore();
  const { login: setLogin, logout, setLoading, setError } = useAuthStore();

  const initiateLogin = useCallback(() => {
    try {
      const authUrl = getAuthorizationUrl();
      window.location.href = authUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to initiate login');
    }
  }, [setError]);

  const handleLogout = useCallback(async () => {
    setLoading(true);
    try {
      if (tokens?.access_token) {
        await revokeToken(tokens.access_token);
      }
      logout();
    } catch (err) {
      console.error('Logout error:', err);
      // Still logout locally even if revocation fails
      logout();
    } finally {
      setLoading(false);
    }
  }, [tokens, logout, setLoading]);

  const fetchUserProfile = useCallback(
    async (accessToken: string) => {
      setLoading(true);
      try {
        const userProfile = await getUserProfile(accessToken);
        return userProfile;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch user profile');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError]
  );

  return {
    user,
    tokens,
    isAuthenticated,
    isLoading,
    error,
    login: initiateLogin,
    logout: handleLogout,
    fetchUserProfile,
    setLogin,
  };
};
