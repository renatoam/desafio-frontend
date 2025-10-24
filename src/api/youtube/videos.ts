import { createYouTubeClient } from './client';
import type { YouTubeVideo, YouTubeChannel } from '../../types/youtube';

/**
 * Get my channel information
 */
export const getMyChannel = async (accessToken: string): Promise<YouTubeChannel> => {
  const client = createYouTubeClient(accessToken);

  const response = await client.get<{ items: YouTubeChannel[] }>('/channels', {
    params: {
      part: 'snippet,statistics,contentDetails',
      mine: true,
    },
  });

  if (!response.data.items || response.data.items.length === 0) {
    throw new Error('No channel found for this user');
  }

  return response.data.items[0];
};

/**
 * Get my uploaded videos
 */
export const getMyVideos = async (
  accessToken: string,
  maxResults: number = 25
): Promise<YouTubeVideo[]> => {
  const client = createYouTubeClient(accessToken);

  const response = await client.get<{ items: YouTubeVideo[] }>('/search', {
    params: {
      part: 'snippet',
      forMine: true,
      type: 'video',
      maxResults,
    },
  });

  return response.data.items;
};

/**
 * Get video by ID
 */
export const getVideoById = async (videoId: string): Promise<YouTubeVideo> => {
  const client = createYouTubeClient();

  const response = await client.get<{ items: YouTubeVideo[] }>('/videos', {
    params: {
      part: 'snippet,contentDetails,statistics',
      id: videoId,
    },
  });

  if (!response.data.items || response.data.items.length === 0) {
    throw new Error('Video not found');
  }

  return response.data.items[0];
};

/**
 * Like a video
 */
export const likeVideo = async (accessToken: string, videoId: string): Promise<void> => {
  const client = createYouTubeClient(accessToken);

  await client.post('/videos/rate', null, {
    params: {
      id: videoId,
      rating: 'like',
    },
  });
};

/**
 * Dislike a video
 */
export const dislikeVideo = async (accessToken: string, videoId: string): Promise<void> => {
  const client = createYouTubeClient(accessToken);

  await client.post('/videos/rate', null, {
    params: {
      id: videoId,
      rating: 'dislike',
    },
  });
};

/**
 * Delete a video
 */
export const deleteVideo = async (accessToken: string, videoId: string): Promise<void> => {
  const client = createYouTubeClient(accessToken);

  await client.delete('/videos', {
    params: {
      id: videoId,
    },
  });
};
