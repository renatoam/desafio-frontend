import { useQuery, useMutation } from '@tanstack/react-query';
import {
  searchVideos,
  getVideoDetails,
  getTrendingVideos,
  getVideosByCategory,
  getRelatedVideos,
} from '../api/youtube';
import type { SearchQuery } from '../types/youtube';

export const useSearchVideos = (query: SearchQuery, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['searchVideos', query],
    queryFn: () => searchVideos(query),
    enabled: enabled && !!query.q,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useVideoDetails = (videoIds: string[]) => {
  return useQuery({
    queryKey: ['videoDetails', videoIds],
    queryFn: () => getVideoDetails(videoIds),
    enabled: videoIds.length > 0,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useTrendingVideos = (regionCode: string = 'US', maxResults: number = 12) => {
  return useQuery({
    queryKey: ['trendingVideos', regionCode, maxResults],
    queryFn: () => getTrendingVideos(regionCode, maxResults),
    staleTime: 15 * 60 * 1000, // 15 minutes
  });
};

export const useVideosByCategory = (categoryId: string, maxResults: number = 12) => {
  return useQuery({
    queryKey: ['videosByCategory', categoryId, maxResults],
    queryFn: () => getVideosByCategory(categoryId, maxResults),
    enabled: categoryId !== '0',
    staleTime: 15 * 60 * 1000, // 15 minutes
  });
};

export const useRelatedVideos = (videoId: string, maxResults: number = 12) => {
  return useQuery({
    queryKey: ['relatedVideos', videoId, maxResults],
    queryFn: () => getRelatedVideos(videoId, maxResults),
    enabled: !!videoId,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useSearchVideosMutation = () => {
  return useMutation({
    mutationFn: (query: SearchQuery) => searchVideos(query),
  });
};
