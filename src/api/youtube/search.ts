import type { SearchQuery, YouTubeSearchResponse } from '../../types/youtube';
import { youtubeClient } from './client';
import { DEFAULT_MAX_RESULTS } from '../../utils/constants';

/**
 * Search for videos on YouTube
 */
export const searchVideos = async (query: SearchQuery): Promise<YouTubeSearchResponse> => {
  const params = {
    part: 'snippet',
    q: query.q,
    type: query.type || 'video',
    maxResults: query.maxResults || DEFAULT_MAX_RESULTS,
    order: query.order || 'relevance',
    pageToken: query.pageToken,
    videoDuration: query.videoDuration,
    videoDefinition: query.videoDefinition,
  };

  const response = await youtubeClient.get<YouTubeSearchResponse>('/search', {
    params,
  });

  return response.data;
};

/**
 * Get video details by IDs
 */
export const getVideoDetails = async (videoIds: string[]): Promise<YouTubeSearchResponse> => {
  const params = {
    part: 'snippet,contentDetails,statistics',
    id: videoIds.join(','),
  };

  const response = await youtubeClient.get<YouTubeSearchResponse>('/videos', {
    params,
  });

  return response.data;
};

/**
 * Get trending videos by region
 */
export const getTrendingVideos = async (
  regionCode: string = 'US',
  maxResults: number = DEFAULT_MAX_RESULTS
): Promise<YouTubeSearchResponse> => {
  const params = {
    part: 'snippet,contentDetails,statistics',
    chart: 'mostPopular',
    regionCode,
    maxResults,
  };

  const response = await youtubeClient.get<YouTubeSearchResponse>('/videos', {
    params,
  });

  return response.data;
};

/**
 * Get videos by category
 */
export const getVideosByCategory = async (
  categoryId: string,
  maxResults: number = DEFAULT_MAX_RESULTS
): Promise<YouTubeSearchResponse> => {
  const params = {
    part: 'snippet,contentDetails,statistics',
    chart: 'mostPopular',
    videoCategoryId: categoryId,
    maxResults,
  };

  const response = await youtubeClient.get<YouTubeSearchResponse>('/videos', {
    params,
  });

  return response.data;
};

/**
 * Get related videos
 */
export const getRelatedVideos = async (
  videoId: string,
  maxResults: number = 12
): Promise<YouTubeSearchResponse> => {
  const params = {
    part: 'snippet',
    relatedToVideoId: videoId,
    type: 'video',
    maxResults,
  };

  const response = await youtubeClient.get<YouTubeSearchResponse>('/search', {
    params,
  });

  return response.data;
};
