import axios from 'axios';

export interface UploadVideoParams {
  file: File;
  title: string;
  description: string;
  tags?: string[];
  categoryId?: string;
  privacyStatus: 'public' | 'private' | 'unlisted';
  onProgress?: (progress: number) => void;
}

export interface UploadVideoResponse {
  id: string;
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      default: {
        url: string;
      };
    };
  };
}

/**
 * Upload a video to YouTube
 */
export const uploadVideo = async (
  accessToken: string,
  params: UploadVideoParams
): Promise<UploadVideoResponse> => {
  // Step 1: Initialize upload
  const metadata = {
    snippet: {
      title: params.title,
      description: params.description,
      tags: params.tags || [],
      categoryId: params.categoryId || '22', // People & Blogs
    },
    status: {
      privacyStatus: params.privacyStatus,
    },
  };

  const formData = new FormData();
  formData.append('metadata', JSON.stringify(metadata));
  formData.append('file', params.file);

  // Step 2: Upload video
  const response = await axios.post<UploadVideoResponse>(
    'https://www.googleapis.com/upload/youtube/v3/videos',
    formData,
    {
      params: {
        part: 'snippet,status',
        uploadType: 'multipart',
      },
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: progressEvent => {
        if (params.onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          params.onProgress(progress);
        }
      },
    }
  );

  return response.data;
};

/**
 * Set video thumbnail
 */
export const setThumbnail = async (
  accessToken: string,
  videoId: string,
  thumbnailFile: File
): Promise<void> => {
  const formData = new FormData();
  formData.append('file', thumbnailFile);

  await axios.post(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set`, formData, {
    params: {
      videoId,
    },
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'multipart/form-data',
    },
  });
};
