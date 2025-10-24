// API Configuration
export const YOUTUBE_API_BASE_URL = 'https://www.googleapis.com/youtube/v3';
export const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
export const YOUTUBE_CLIENT_ID = import.meta.env.VITE_YOUTUBE_CLIENT_ID;
export const YOUTUBE_CLIENT_SECRET = import.meta.env.VITE_YOUTUBE_CLIENT_SECRET;
export const OAUTH_REDIRECT_URI = import.meta.env.VITE_OAUTH_REDIRECT_URI;
export const OAUTH_SCOPES = import.meta.env.VITE_OAUTH_SCOPES || '';

// OAuth URLs
export const OAUTH_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
export const OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token';

// LocalStorage Keys
export const STORAGE_KEYS = {
  SEARCH_HISTORY: 'yt_search_history',
  AUTH_TOKEN: 'yt_auth_token',
  USER_DATA: 'yt_user_data',
} as const;

// App Configuration
export const MAX_SEARCH_HISTORY = 20;
export const DEFAULT_MAX_RESULTS = 12;
export const DEFAULT_VIDEO_ORDER = 'relevance';

// Video Categories
export const VIDEO_CATEGORIES = [
  { id: '0', name: 'All' },
  { id: '10', name: 'Music' },
  { id: '20', name: 'Gaming' },
  { id: '22', name: 'People & Blogs' },
  { id: '23', name: 'Comedy' },
  { id: '24', name: 'Entertainment' },
  { id: '25', name: 'News & Politics' },
  { id: '26', name: 'Howto & Style' },
  { id: '27', name: 'Education' },
  { id: '28', name: 'Science & Technology' },
] as const;
