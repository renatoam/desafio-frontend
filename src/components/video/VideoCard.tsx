import type { YouTubeVideo } from '../../types/youtube';
import { formatNumber, formatRelativeTime, formatDuration } from '../../utils/formatters';
import { Card } from '../ui/Card';

interface VideoCardProps {
  video: YouTubeVideo;
  onClick?: () => void;
}

export const VideoCard = ({ video, onClick }: VideoCardProps) => {
  const thumbnail = video.snippet.thumbnails.medium || video.snippet.thumbnails.high;
  const duration = video.contentDetails?.duration;
  const views = video.statistics?.viewCount;

  return (
    <Card hover onClick={onClick} className="overflow-hidden">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-200 dark:bg-gray-700">
        <img
          src={thumbnail.url}
          alt={video.snippet.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {duration && (
          <span className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
            {formatDuration(duration)}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        {/* Title */}
        <h3 className="font-semibold text-sm line-clamp-2 mb-2 text-gray-900 dark:text-gray-100">
          {video.snippet.title}
        </h3>

        {/* Channel */}
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
          {video.snippet.channelTitle}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
          {views && <span>{formatNumber(views)} views</span>}
          {views && <span>•</span>}
          <span>{formatRelativeTime(video.snippet.publishedAt)}</span>
        </div>
      </div>
    </Card>
  );
};
