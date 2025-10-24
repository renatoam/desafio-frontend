import type { YouTubeVideo } from '../../types/youtube';
import { VideoCard } from './VideoCard';

interface VideoGridProps {
  videos: YouTubeVideo[];
  onVideoClick?: (video: YouTubeVideo) => void;
}

export const VideoGrid = ({ videos, onVideoClick }: VideoGridProps) => {
  if (videos.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-gray-500 dark:text-gray-400">
        <p>No videos found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {videos.map(video => {
        const videoId = typeof video.id === 'string' ? video.id : video.id.videoId;
        return <VideoCard key={videoId} video={video} onClick={() => onVideoClick?.(video)} />;
      })}
    </div>
  );
};
