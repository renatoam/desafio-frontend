import { createYouTubeClient } from './client';
import type { YouTubeVideo, YouTubeChannel } from '../../types/youtube';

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

export const getVideoById = async (
  videoId: string,
  accessToken?: string
): Promise<YouTubeVideo> => {
  const client = createYouTubeClient(accessToken);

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

export const likeVideo = async (accessToken: string, videoId: string): Promise<void> => {
  const client = createYouTubeClient(accessToken);

  await client.post('/videos/rate', null, {
    params: {
      id: videoId,
      rating: 'like',
    },
  });
};

export const dislikeVideo = async (accessToken: string, videoId: string): Promise<void> => {
  const client = createYouTubeClient(accessToken);

  await client.post('/videos/rate', null, {
    params: {
      id: videoId,
      rating: 'dislike',
    },
  });
};

export const deleteVideo = async (accessToken: string, videoId: string): Promise<void> => {
  const client = createYouTubeClient(accessToken);

  await client.delete('/videos', {
    params: {
      id: videoId,
    },
  });
};
