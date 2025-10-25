import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { uploadVideo, setThumbnail } from '../../api/youtube';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

export const UploadPage = () => {
  const navigate = useNavigate();
  const { tokens, isAuthenticated } = useAuthStore();
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [uploadedVideoId, setUploadedVideoId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    categoryId: '22',
    privacyStatus: 'public' as 'public' | 'private' | 'unlisted',
  });

  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!videoFile || !tokens?.access_token) {
        setError('Please select a video file');
        return;
      }

      setIsUploading(true);
      setError(null);
      setWarning(null);
      setProgress(0);

      try {
        const result = await uploadVideo(tokens.access_token, {
          file: videoFile,
          title: formData.title,
          description: formData.description,
          tags: formData.tags.split(',').map(tag => tag.trim()),
          categoryId: formData.categoryId,
          privacyStatus: formData.privacyStatus,
          onProgress: setProgress,
        });

        setUploadedVideoId(result.id);

        if (thumbnailFile) {
          try {
            await setThumbnail(tokens.access_token, result.id, thumbnailFile);
          } catch (thumbnailErr) {
            console.error('Thumbnail upload error:', thumbnailErr);

            if (thumbnailErr && typeof thumbnailErr === 'object' && 'response' in thumbnailErr) {
              const axiosError = thumbnailErr as { response?: { status?: number } };
              if (axiosError.response?.status === 403) {
                setWarning(
                  'Custom thumbnails require a verified YouTube channel. You can verify your channel and set the thumbnail manually on YouTube.'
                );
                return;
              }
            }
            setWarning('Thumbnail upload failed. You can set it manually on YouTube.');
            return;
          }
        }
      } catch (err) {
        console.error('Upload error:', err);
        setError(err instanceof Error ? err.message : 'Failed to upload video');
        setUploadedVideoId(null);
      } finally {
        setIsUploading(false);
      }
    },
    [videoFile, thumbnailFile, tokens, formData]
  );

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setThumbnailFile(file);
    }
  };
  if (!isAuthenticated) {
    navigate('/');
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Upload Video</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Video File
          </h2>
          <input
            type="file"
            accept="video/*"
            onChange={handleVideoChange}
            disabled={isUploading}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
          />
          {videoPreview && (
            <div className="mt-4">
              <video src={videoPreview} controls className="w-full max-h-64 rounded-lg" />
            </div>
          )}
        </Card>

        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Video Details</h2>

          <Input
            label="Title"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter video title"
            required
            disabled={isUploading}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter video description"
              rows={4}
              disabled={isUploading}
              className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <Input
            label="Tags (comma-separated)"
            value={formData.tags}
            onChange={e => setFormData({ ...formData, tags: e.target.value })}
            placeholder="tag1, tag2, tag3"
            disabled={isUploading}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Privacy
            </label>
            <select
              value={formData.privacyStatus}
              onChange={e =>
                setFormData({
                  ...formData,
                  privacyStatus: e.target.value as 'public' | 'private' | 'unlisted',
                })
              }
              disabled={isUploading}
              className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="public">Public</option>
              <option value="unlisted">Unlisted</option>
              <option value="private">Private</option>
            </select>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Thumbnail (Optional)
          </h2>
          <p className="text-sm text-yellow-600 dark:text-yellow-400 mb-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            ⚠️ Custom thumbnails require a verified YouTube channel. If your channel is not
            verified, the video will still upload successfully, but the thumbnail will be skipped.{' '}
            <a
              href="https://www.youtube.com/verify"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-yellow-700 dark:hover:text-yellow-300"
            >
              Verify your channel here
            </a>
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={handleThumbnailChange}
            disabled={isUploading}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
          />
        </Card>

        {isUploading && (
          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700 dark:text-gray-300">Uploading...</span>
                <span className="text-gray-700 dark:text-gray-300">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-red-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </Card>
        )}

        {uploadedVideoId && !error && (
          <div className="space-y-4">
            <div className="p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="flex-1">
                  <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                    Video Uploaded Successfully!
                  </h3>
                  <p className="text-sm text-green-700 dark:text-green-300 mb-3">
                    Your video is being processed by YouTube. This usually takes a few minutes. You
                    can watch it on YouTube or wait and refresh this page.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://youtube.com/watch?v=${uploadedVideoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                    >
                      Watch on YouTube
                    </a>
                    <button
                      onClick={() => navigate(`/watch?v=${uploadedVideoId}`)}
                      className="px-4 py-2 bg-green-600 dark:bg-green-700 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-800 transition-colors text-sm font-medium"
                    >
                      Try to Watch Here
                    </button>
                    <button
                      onClick={() => {
                        setUploadedVideoId(null);
                        setWarning(null);
                        setVideoFile(null);
                        setThumbnailFile(null);
                        setVideoPreview(null);
                        setFormData({
                          title: '',
                          description: '',
                          tags: '',
                          categoryId: '22',
                          privacyStatus: 'public',
                        });
                      }}
                      className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
                    >
                      Upload Another Video
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {warning && (
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                  <p className="text-sm text-yellow-800 dark:text-yellow-300">{warning}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        <div className="flex gap-4">
          <Button
            type="submit"
            variant="primary"
            isLoading={isUploading}
            disabled={!videoFile || !formData.title}
          >
            Upload Video
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('/')}
            disabled={isUploading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};
