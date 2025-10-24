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

export const uploadVideo = async (
  accessToken: string,
  params: UploadVideoParams
): Promise<UploadVideoResponse> => {
  const metadata = {
    snippet: {
      title: params.title,
      description: params.description,
      tags: params.tags || [],
      categoryId: params.categoryId || '22',
    },
    status: {
      privacyStatus: params.privacyStatus,
    },
  };

  const boundary = '-------314159265358979323846';
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const reader = new FileReader();

  const videoBytes = await new Promise<ArrayBuffer>((resolve, reject) => {
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = reject;
    reader.readAsArrayBuffer(params.file);
  });

  const metadataString = JSON.stringify(metadata);

  const requestBody =
    delimiter +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    metadataString +
    delimiter +
    `Content-Type: ${params.file.type}\r\n\r\n`;

  const uint8Array = new Uint8Array(
    requestBody.length + videoBytes.byteLength + closeDelimiter.length
  );

  for (let i = 0; i < requestBody.length; i++) {
    uint8Array[i] = requestBody.charCodeAt(i);
  }

  uint8Array.set(new Uint8Array(videoBytes), requestBody.length);

  for (let i = 0; i < closeDelimiter.length; i++) {
    uint8Array[requestBody.length + videoBytes.byteLength + i] = closeDelimiter.charCodeAt(i);
  }

  const response = await axios.post<UploadVideoResponse>(
    'https://www.googleapis.com/upload/youtube/v3/videos',
    uint8Array,
    {
      params: {
        part: 'snippet,status',
        uploadType: 'multipart',
      },
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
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
