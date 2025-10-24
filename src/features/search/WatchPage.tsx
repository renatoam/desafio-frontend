import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getVideoById, getRelatedVideos, getTrendingVideos } from '../../api/youtube';
import { VideoPlayer } from '../../components/video/VideoPlayer';
import { VideoCard } from '../../components/video/VideoCard';
import { Spinner } from '../../components/ui/Spinner';
import { formatNumber, formatRelativeTime } from '../../utils/formatters';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get('v') || '';
  const navigate = useNavigate();
  const { tokens } = useAuthStore();
  const {
    data: video,
    isLoading: videoLoading,
    error: videoError,
  } = useQuery({
    queryKey: ['video', videoId, tokens?.access_token],
    queryFn: () => getVideoById(videoId, tokens?.access_token),
    enabled: !!videoId,
    retry: 3,
    retryDelay: 2000,
  });
  const { data: relatedData, isLoading: relatedLoading } = useQuery({
    queryKey: ['relatedVideos', videoId],
    queryFn: () => getRelatedVideos(videoId, 12),
    enabled: !!videoId,
  });

  const { data: trendingData } = useQuery({
    queryKey: ['trending'],
    queryFn: () => getTrendingVideos('US', 12),
    enabled: !!videoId && (!relatedData || relatedData.items.length === 0),
  });

  if (!videoId) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">No video selected</p>
      </div>
    );
  }

  if (videoLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (videoError) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12 space-y-6">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
          <div className="flex justify-center mb-4">
            <svg
              className="w-16 h-16 text-yellow-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            Video is Processing
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Your video was uploaded successfully and is currently being processed by YouTube. This
            usually takes a few minutes.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            You can check your video status directly on{' '}
            <a
              href={`https://youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 dark:text-red-400 underline hover:text-red-700 dark:hover:text-red-300"
            >
              YouTube
            </a>
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Refresh Page
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400">Video not found</p>
      </div>
    );
  }

  const relatedVideos = relatedData?.items || [];
  const showTrending = relatedVideos.length === 0;
  const videosToShow = showTrending ? trendingData?.items || [] : relatedVideos;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <VideoPlayer videoId={videoId} title={video.snippet.title} />

        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {video.snippet.title}
          </h1>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100">
                {video.snippet.channelTitle}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {formatRelativeTime(video.snippet.publishedAt)}
              </p>
            </div>

            {video.statistics && (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-gray-600 dark:text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path
                      fillRule="evenodd"
                      d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {formatNumber(video.statistics.viewCount)} views
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-gray-600 dark:text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {formatNumber(video.statistics.likeCount)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {video.snippet.description}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {showTrending ? 'Trending Videos' : 'Related Videos'}
        </h2>

        {relatedLoading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : videosToShow.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400 text-sm">No related videos available</p>
          </div>
        ) : (
          <div className="space-y-4">
            {videosToShow.map(relatedVideo => {
              const relatedVideoId =
                typeof relatedVideo.id === 'string' ? relatedVideo.id : relatedVideo.id.videoId;
              return (
                <VideoCard
                  key={relatedVideoId}
                  video={relatedVideo}
                  onClick={() => navigate(`/watch?v=${relatedVideoId}`)}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
