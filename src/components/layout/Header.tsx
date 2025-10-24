import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui/Button';
import { SearchBar } from '../search/SearchBar';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
  const { isAuthenticated, user, login, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-2 sm:px-4">
        <div className="flex items-center gap-2 sm:gap-4 h-14 sm:h-16">
          <Link to="/" className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8 text-red-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            <span className="hidden sm:inline text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100">
              YouTubeApp
            </span>
          </Link>

          <div className="flex-1 max-w-2xl mx-2 sm:mx-0">
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            {isAuthenticated ? (
              <>
                <Link to="/upload" className="hidden sm:inline">
                  <Button variant="ghost" size="sm">
                    <svg
                      className="w-5 h-5 sm:mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span className="hidden sm:inline">Upload</span>
                  </Button>
                </Link>
                <Link to="/upload" className="sm:hidden">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                    <svg
                      className="w-5 h-5 text-gray-700 dark:text-gray-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </button>
                </Link>
                <div className="flex items-center gap-1 sm:gap-2">
                  {user?.picture && (
                    <img
                      src={user.picture}
                      alt={user.name}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full"
                    />
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    className="hidden sm:inline-flex"
                  >
                    Logout
                  </Button>
                  <button
                    onClick={logout}
                    className="sm:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                    aria-label="Logout"
                  >
                    <svg
                      className="w-5 h-5 text-gray-700 dark:text-gray-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={login}
                  className="hidden sm:inline-flex"
                >
                  Sign In
                </Button>
                <button
                  onClick={login}
                  className="sm:hidden px-3 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
