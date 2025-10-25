import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { getMyVideos } from '../../api/youtube';
import { useAuthStore } from '../../store/authStore';
import { VideoCard } from '../../components/video/VideoCard';
import { Spinner } from '../../components/ui/Spinner';

export const MyVideosPage = () => {
  const navigate = useNavigate();
  const { tokens, isAuthenticated } = useAuthStore();

  const { data: videos, isLoading } = useQuery({
    queryKey: ['myVideos', tokens?.access_token],
    queryFn: () => getMyVideos(tokens!.access_token, 50),
    enabled: !!tokens?.access_token,
  });

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            Sign In Required
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            You need to sign in to view your videos.
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const videosList = videos || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">My Videos</h1>
        <button
          onClick={() => navigate('/upload')}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Upload Video
        </button>
      </div>

      {videosList.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8">
            <svg
              className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              No videos yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start by uploading your first video!
            </p>
            <button
              onClick={() => navigate('/upload')}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Upload Your First Video
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-gray-600 dark:text-gray-400">
            {videosList.length} {videosList.length === 1 ? 'video' : 'videos'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {videosList.map(video => {
              const videoId = typeof video.id === 'string' ? video.id : video.id.videoId;
              return (
                <VideoCard
                  key={videoId}
                  video={video}
                  onClick={() => navigate(`/watch?v=${videoId}`)}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
