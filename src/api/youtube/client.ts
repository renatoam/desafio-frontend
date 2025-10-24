import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';
import { YOUTUBE_API_BASE_URL, YOUTUBE_API_KEY } from '../../utils/constants';

/**
 * Create YouTube API client
 */
export const createYouTubeClient = (accessToken?: string): AxiosInstance => {
  const config: AxiosRequestConfig = {
    baseURL: YOUTUBE_API_BASE_URL,
    params: {
      key: YOUTUBE_API_KEY,
    },
  };

  if (accessToken) {
    config.headers = {
      Authorization: `Bearer ${accessToken}`,
    };
  }

  const client = axios.create(config);

  // Request interceptor
  client.interceptors.request.use(
    config => {
      console.log(`[YouTube API] ${config.method?.toUpperCase()} ${config.url}`);
      return config;
    },
    error => {
      console.error('[YouTube API] Request error:', error);
      return Promise.reject(error);
    }
  );

  // Response interceptor
  client.interceptors.response.use(
    response => {
      console.log(`[YouTube API] Response:`, response.status);
      return response;
    },
    error => {
      console.error('[YouTube API] Response error:', error.response?.data || error.message);

      // Handle specific error cases
      if (error.response?.status === 401) {
        console.error('[YouTube API] Unauthorized - Token may be expired');
        // TODO: Trigger token refresh
      } else if (error.response?.status === 403) {
        console.error('[YouTube API] Forbidden - Check API quota or permissions');
      } else if (error.response?.status === 404) {
        console.error('[YouTube API] Resource not found');
      }

      return Promise.reject(error);
    }
  );

  return client;
};

// Default client without authentication
export const youtubeClient = createYouTubeClient();
