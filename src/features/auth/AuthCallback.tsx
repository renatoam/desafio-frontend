import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { exchangeCodeForTokens, getUserProfile } from '../../api/youtube';
import { Spinner } from '../../components/ui/Spinner';
import { useAuth } from '../../hooks/useAuth';

export const AuthCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setLogin } = useAuth();

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get('code');
      const error = searchParams.get('error');

      if (error) {
        console.error('Authentication failed:', error);
        navigate('/');
        return;
      }

      if (!code) {
        console.error('No authorization code received');
        navigate('/');
        return;
      }

      try {
        // Exchange code for tokens
        const tokens = await exchangeCodeForTokens(code);

        // Get user profile
        const user = await getUserProfile(tokens.access_token);

        // Save to store
        setLogin(user, tokens);

        // Redirect to home
        navigate('/');
      } catch (err) {
        console.error('Auth error:', err);
        navigate('/');
      }
    };

    handleCallback();
  }, [searchParams, navigate, setLogin]);

  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="text-center space-y-4">
        <Spinner size="lg" />
        <p className="text-gray-600 dark:text-gray-400">Authenticating...</p>
      </div>
    </div>
  );
};
