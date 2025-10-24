import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSearchStore } from '../../store/searchStore';
import { searchVideos } from '../../api/youtube';
import { VideoGrid } from '../../components/video/VideoGrid';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import type { YouTubeVideo } from '../../types/youtube';

export const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';

  const {
    results,
    isLoading,
    error,
    nextPageToken,
    hasMore,
    setResults,
    appendResults,
    setLoading,
    setError,
    setNextPageToken,
  } = useSearchStore();

  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Perform search when query changes
  useEffect(() => {
    if (!queryParam) return;

    const performSearch = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await searchVideos({ q: queryParam });
        setResults(data.items);
        setNextPageToken(data.nextPageToken || null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to search videos');
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [queryParam, setResults, setLoading, setError, setNextPageToken]);

  // Load more results
  const handleLoadMore = async () => {
    if (!nextPageToken || isLoadingMore) return;

    setIsLoadingMore(true);
    try {
      const data = await searchVideos({
        q: queryParam,
        pageToken: nextPageToken,
      });
      appendResults(data.items);
      setNextPageToken(data.nextPageToken || null);
    } catch (err) {
      console.error('Failed to load more:', err);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleVideoClick = (video: YouTubeVideo) => {
    const videoId = typeof video.id === 'string' ? video.id : video.id.videoId;
    navigate(`/watch?v=${videoId}`);
  };

  if (!queryParam) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">Enter a search query to find videos</p>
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

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Search results for "{queryParam}"
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {results.length} {results.length === 1 ? 'result' : 'results'} found
        </p>
      </div>

      {/* Results Grid */}
      <VideoGrid videos={results} onVideoClick={handleVideoClick} />

      {/* Load More Button */}
      {hasMore && (
        <div className="flex justify-center pt-4">
          <Button variant="secondary" onClick={handleLoadMore} isLoading={isLoadingMore}>
            Load More
          </Button>
        </div>
      )}
    </div>
  );
};
