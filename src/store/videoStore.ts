import { create } from 'zustand';
import type { YouTubeVideo } from '../types/youtube';

interface VideoState {
  trendingVideos: YouTubeVideo[];
  selectedVideo: YouTubeVideo | null;
  recommendedVideos: YouTubeVideo[];
  isLoading: boolean;
  error: string | null;

  // Actions
  setTrendingVideos: (videos: YouTubeVideo[]) => void;
  setSelectedVideo: (video: YouTubeVideo | null) => void;
  setRecommendedVideos: (videos: YouTubeVideo[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearSelectedVideo: () => void;
}

export const useVideoStore = create<VideoState>(set => ({
  trendingVideos: [],
  selectedVideo: null,
  recommendedVideos: [],
  isLoading: false,
  error: null,

  setTrendingVideos: videos => set({ trendingVideos: videos }),

  setSelectedVideo: video => set({ selectedVideo: video }),

  setRecommendedVideos: videos => set({ recommendedVideos: videos }),

  setLoading: loading => set({ isLoading: loading }),

  setError: error => set({ error }),

  clearSelectedVideo: () => set({ selectedVideo: null }),
}));
