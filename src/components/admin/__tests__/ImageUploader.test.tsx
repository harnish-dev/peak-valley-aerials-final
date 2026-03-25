import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/test-utils';
import ImageUploader from '../ImageUploader';

vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({
        data: { session: { user: { email: 'admin@test.com' } } },
      }),
    },
    storage: {
      from: vi.fn().mockReturnValue({
        upload: vi.fn().mockResolvedValue({ data: { path: 'test/image.jpg' }, error: null }),
        getPublicUrl: vi.fn().mockReturnValue({ data: { publicUrl: 'https://example.com/image.jpg' } }),
        list: vi.fn().mockResolvedValue({ data: [], error: null }),
        remove: vi.fn().mockResolvedValue({ data: [], error: null }),
      }),
    },
  },
}));

describe('ImageUploader', () => {
  const defaultProps = {
    projectSlug: 'test-project',
    existingImages: [] as { url: string; name: string; size: number; category: string }[],
    onImagesChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the drop zone with instructions', async () => {
    renderWithProviders(<ImageUploader {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText(/drag & drop images here/i)).toBeInTheDocument();
    });
  });

  it('renders storage usage bar', async () => {
    renderWithProviders(<ImageUploader {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText(/storage/i)).toBeInTheDocument();
      expect(screen.getByText(/50 MB/i)).toBeInTheDocument();
    });
  });

  it('shows existing images with filenames', async () => {
    const propsWithImages = {
      ...defaultProps,
      existingImages: [
        { url: 'https://example.com/img1.jpg', name: 'photo-aerial.jpg', size: 1024, category: 'Aerial' },
      ],
    };

    renderWithProviders(<ImageUploader {...propsWithImages} />);

    await waitFor(() => {
      expect(screen.getByText('photo-aerial.jpg')).toBeInTheDocument();
    });
  });

  it('renders default category selector', async () => {
    renderWithProviders(<ImageUploader {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText(/default category/i)).toBeInTheDocument();
    });
  });

  it('shows file type info', async () => {
    renderWithProviders(<ImageUploader {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText(/JPG, PNG, WebP/i)).toBeInTheDocument();
    });
  });

  it('shows remove button for existing images on hover area', async () => {
    const propsWithImages = {
      ...defaultProps,
      existingImages: [
        { url: 'https://example.com/img1.jpg', name: 'img1.jpg', size: 1024, category: 'Aerial' },
      ],
    };

    renderWithProviders(<ImageUploader {...propsWithImages} />);

    await waitFor(() => {
      // The image card has a remove button (hidden until hover, but present in DOM)
      const removeButtons = screen.getAllByRole('button');
      expect(removeButtons.length).toBeGreaterThan(0);
    });
  });

  it('shows usage percentage', async () => {
    const propsWithImages = {
      ...defaultProps,
      existingImages: [
        { url: 'https://example.com/img1.jpg', name: 'img1.jpg', size: 5 * 1024 * 1024, category: 'Aerial' },
      ],
    };

    renderWithProviders(<ImageUploader {...propsWithImages} />);

    await waitFor(() => {
      // 5MB / 50MB = 10%
      expect(screen.getByText('10%')).toBeInTheDocument();
    });
  });
});
