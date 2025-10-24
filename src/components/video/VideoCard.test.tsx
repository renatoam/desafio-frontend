import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { VideoCard } from './VideoCard';
import type { YouTubeVideo } from '../../types/youtube';

const mockVideo: YouTubeVideo = {
  kind: 'youtube#video',
  etag: 'test',
  id: 'video123',
  snippet: {
    publishedAt: '2024-01-15T10:00:00Z',
    channelId: 'channel123',
    title: 'Test Video Title',
    description: 'Test description',
    thumbnails: {
      default: { url: 'https://example.com/thumb.jpg', width: 120, height: 90 },
      medium: { url: 'https://example.com/thumb-med.jpg', width: 320, height: 180 },
      high: { url: 'https://example.com/thumb-high.jpg', width: 480, height: 360 },
    },
    channelTitle: 'Test Channel',
  },
  contentDetails: {
    duration: 'PT10M30S',
    dimension: '2d',
    definition: 'hd',
    caption: 'false',
  },
  statistics: {
    viewCount: '1234567',
    likeCount: '50000',
    commentCount: '1000',
  },
};

describe('VideoCard Integration', () => {
  it('renders video information correctly', () => {
    render(<VideoCard video={mockVideo} />);

    expect(screen.getByText('Test Video Title')).toBeInTheDocument();
    expect(screen.getByText('Test Channel')).toBeInTheDocument();
    expect(screen.getByText('1.2M views')).toBeInTheDocument();
  });

  it('displays video thumbnail', () => {
    render(<VideoCard video={mockVideo} />);

    const img = screen.getByAltText('Test Video Title');
    expect(img).toHaveAttribute('src', 'https://example.com/thumb-med.jpg');
  });

  it('shows formatted duration', () => {
    render(<VideoCard video={mockVideo} />);

    expect(screen.getByText('10:30')).toBeInTheDocument();
  });

  it('calls onClick when card is clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    const { container } = render(<VideoCard video={mockVideo} onClick={handleClick} />);

    const card = container.firstChild as HTMLElement;
    await user.click(card);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
