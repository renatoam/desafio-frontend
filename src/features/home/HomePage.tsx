import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrendingVideos, useVideosByCategory } from '../../hooks/useYouTubeAPI';
import { VideoGrid } from '../../components/video/VideoGrid';
import { Spinner } from '../../components/ui/Spinner';
import { VIDEO_CATEGORIES } from '../../utils/constants';
import type { YouTubeVideo } from '../../types/youtube';

export const HomePage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('0');

  // Fetch videos based on category
  const { data: trendingData, isLoading: trendingLoading } = useTrendingVideos('US', 24);
  const { data: categoryData, isLoading: categoryLoading } = useVideosByCategory(
    selectedCategory,
    24
  );

  const isLoading = selectedCategory === '0' ? trendingLoading : categoryLoading;
  const videos = selectedCategory === '0' ? trendingData?.items || [] : categoryData?.items || [];

  const handleVideoClick = (video: YouTubeVideo) => {
    const videoId = typeof video.id === 'string' ? video.id : video.id.videoId;
    navigate(`/watch?v=${videoId}`);
  };

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {VIDEO_CATEGORIES.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`
              px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors
              ${
                selectedCategory === category.id
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
              }
            `}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : (
        <>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {selectedCategory === '0'
                ? 'Trending'
                : VIDEO_CATEGORIES.find(c => c.id === selectedCategory)?.name}
            </h2>
            <VideoGrid videos={videos} onVideoClick={handleVideoClick} />
          </div>

          {videos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No videos found in this category</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};
