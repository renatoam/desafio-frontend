import axios from 'axios';
import type { OAuthTokens, YouTubeUser } from '../../types/youtube';
import {
  YOUTUBE_CLIENT_ID,
  YOUTUBE_CLIENT_SECRET,
  OAUTH_AUTH_URL,
  OAUTH_TOKEN_URL,
  OAUTH_REDIRECT_URI,
  OAUTH_SCOPES,
} from '../../utils/constants';

export const getAuthorizationUrl = (): string => {
  const params = new URLSearchParams({
    client_id: YOUTUBE_CLIENT_ID,
    redirect_uri: OAUTH_REDIRECT_URI,
    response_type: 'code',
    scope: OAUTH_SCOPES,
    access_type: 'offline',
    prompt: 'consent',
  });

  return `${OAUTH_AUTH_URL}?${params.toString()}`;
};

export const exchangeCodeForTokens = async (code: string): Promise<OAuthTokens> => {
  const params = new URLSearchParams({
    code,
    client_id: YOUTUBE_CLIENT_ID,
    client_secret: YOUTUBE_CLIENT_SECRET,
    redirect_uri: OAUTH_REDIRECT_URI,
    grant_type: 'authorization_code',
  });

  const response = await axios.post<OAuthTokens>(OAUTH_TOKEN_URL, params, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  return response.data;
};

export const refreshAccessToken = async (refreshToken: string): Promise<OAuthTokens> => {
  const params = new URLSearchParams({
    refresh_token: refreshToken,
    client_id: YOUTUBE_CLIENT_ID,
    client_secret: YOUTUBE_CLIENT_SECRET,
    grant_type: 'refresh_token',
  });

  const response = await axios.post<OAuthTokens>(OAUTH_TOKEN_URL, params, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  return response.data;
};

export const getUserProfile = async (accessToken: string): Promise<YouTubeUser> => {
  const response = await axios.get<YouTubeUser>('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response.data;
};

export const revokeToken = async (token: string): Promise<void> => {
  await axios.post('https://oauth2.googleapis.com/revoke', {
    token,
  });
};
