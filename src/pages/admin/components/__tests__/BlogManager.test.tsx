import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders, userEvent } from '@/test/test-utils';
import BlogManager from '../BlogManager';

const mockBlogs = [
  {
    id: 'blog-1',
    title: 'Drone Photography Tips',
    slug: 'drone-photography-tips',
    excerpt: 'Learn the best tips',
    content: 'Full blog content here with many words to test reading time estimation accurately.',
    cover_image: null,
    category: 'Photography',
    tags: ['Drone', 'Aerial'],
    published: true,
    published_at: '2026-03-15T10:00:00Z',
    created_at: '2026-03-15T10:00:00Z',
    author_name: 'Peak Valley Aerials',
    author_bio: 'Test bio',
    author_avatar: null,
    meta_title: 'Drone Tips',
    meta_description: 'Best drone tips',
    featured: true,
    reading_time_minutes: 3,
  },
  {
    id: 'blog-2',
    title: 'Aerial Mapping Guide',
    slug: 'aerial-mapping-guide',
    excerpt: null,
    content: null,
    cover_image: null,
    category: 'Mapping',
    tags: null,
    published: false,
    published_at: null,
    created_at: '2026-03-10T10:00:00Z',
    author_name: null,
    author_bio: null,
    author_avatar: null,
    meta_title: null,
    meta_description: null,
    featured: false,
    reading_time_minutes: null,
  },
];

const { fromMock } = vi.hoisted(() => ({ fromMock: vi.fn() }));

vi.mock('@/integrations/supabase/client', () => {
  return {
    supabase: {
      from: fromMock,
      auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: { user: { email: 'admin@test.com' } } } }),
      },
      storage: {
        from: vi.fn().mockReturnValue({
          upload: vi.fn().mockResolvedValue({ data: { path: 'test.jpg' }, error: null }),
          getPublicUrl: vi.fn().mockReturnValue({ data: { publicUrl: 'https://example.com/test.jpg' } }),
          list: vi.fn().mockResolvedValue({ data: [], error: null }),
        }),
      },
    },
  };
});

describe('BlogManager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fromMock.mockImplementation(() => {
      const obj: Record<string, unknown> = {};
      obj.select = vi.fn().mockReturnValue(obj);
      obj.insert = vi.fn().mockReturnValue(obj);
      obj.update = vi.fn().mockReturnValue(obj);
      obj.delete = vi.fn().mockReturnValue(obj);
      obj.eq = vi.fn().mockReturnValue(obj);
      obj.order = vi.fn().mockReturnValue(obj);
      obj.single = vi.fn().mockReturnValue({ data: null, error: null });
      obj.then = vi.fn().mockImplementation((resolve) => resolve({ data: mockBlogs, error: null }));
      return obj;
    });
  });

  it('renders the blog posts list', async () => {
    renderWithProviders(<BlogManager />);

    await waitFor(() => {
      expect(screen.getByText('Drone Photography Tips')).toBeInTheDocument();
      expect(screen.getByText('Aerial Mapping Guide')).toBeInTheDocument();
    });
  });

  it('shows published/draft status', async () => {
    renderWithProviders(<BlogManager />);

    await waitFor(() => {
      expect(screen.getByText('Published')).toBeInTheDocument();
      expect(screen.getByText('Draft')).toBeInTheDocument();
    });
  });

  it('shows category for each post', async () => {
    renderWithProviders(<BlogManager />);

    await waitFor(() => {
      expect(screen.getByText('Photography')).toBeInTheDocument();
      expect(screen.getByText('Mapping')).toBeInTheDocument();
    });
  });

  it('shows create form when New Post is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<BlogManager />);

    await waitFor(() => {
      expect(screen.getByText('Drone Photography Tips')).toBeInTheDocument();
    });

    const newBtn = screen.getByRole('button', { name: /new post/i });
    await user.click(newBtn);

    await waitFor(() => {
      expect(screen.getByText('New Blog Post')).toBeInTheDocument();
    });
  });

  it('renders the blog manager card title', async () => {
    renderWithProviders(<BlogManager />);

    await waitFor(() => {
      expect(screen.getByText('Blog Posts')).toBeInTheDocument();
    });
  });

  it('shows author name in the table', async () => {
    renderWithProviders(<BlogManager />);

    await waitFor(() => {
      expect(screen.getByText('Peak Valley Aerials')).toBeInTheDocument();
    });
  });
});

// Unit test for reading time estimation
describe('estimateReadingTime', () => {
  // Replicate the function from BlogManager
  function estimateReadingTime(content: string): number {
    if (!content) return 1;
    return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
  }

  it('returns 1 for empty content', () => {
    expect(estimateReadingTime('')).toBe(1);
  });

  it('returns 1 for short content (under 200 words)', () => {
    const words = Array(100).fill('word').join(' ');
    expect(estimateReadingTime(words)).toBe(1);
  });

  it('returns 1 for exactly 200 words', () => {
    const words = Array(200).fill('word').join(' ');
    expect(estimateReadingTime(words)).toBe(1);
  });

  it('returns 2 for 201-400 words', () => {
    const words = Array(300).fill('word').join(' ');
    expect(estimateReadingTime(words)).toBe(2);
  });

  it('returns 3 for 401-600 words', () => {
    const words = Array(500).fill('word').join(' ');
    expect(estimateReadingTime(words)).toBe(3);
  });
});
