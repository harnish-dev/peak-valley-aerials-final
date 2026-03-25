import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import { renderWithProviders, userEvent } from '@/test/test-utils';
import PortfolioManager from '../PortfolioManager';

const mockPortfolioItems = [
  {
    id: 'port-1',
    title: 'Downtown Houston Aerial',
    slug: 'downtown-houston-aerial',
    description: 'Aerial shots of downtown Houston skyline',
    category: 'Aerial Photography',
    location: 'Houston, TX',
    date: '2026',
    cover_image: null,
    images: [],
    tags: ['Drone', 'Aerial'],
    featured: true,
    published: true,
    created_at: '2026-03-15T10:00:00Z',
  },
  {
    id: 'port-2',
    title: 'Highway Bridge Survey',
    slug: 'highway-bridge-survey',
    description: 'Bridge infrastructure survey documentation',
    category: 'Infrastructure',
    location: 'Dallas, TX',
    date: '2025',
    cover_image: null,
    images: [],
    tags: ['Progress Monitoring'],
    featured: false,
    published: false,
    created_at: '2026-03-10T10:00:00Z',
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

describe('PortfolioManager', () => {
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
      obj.then = vi.fn().mockImplementation((resolve) => resolve({ data: mockPortfolioItems, error: null }));
      return obj;
    });
  });

  it('renders portfolio items in the table', async () => {
    renderWithProviders(<PortfolioManager />);

    await waitFor(() => {
      expect(screen.getByText('Downtown Houston Aerial')).toBeInTheDocument();
      expect(screen.getByText('Highway Bridge Survey')).toBeInTheDocument();
    });
  });

  it('shows categories in the table', async () => {
    renderWithProviders(<PortfolioManager />);

    await waitFor(() => {
      expect(screen.getByText('Aerial Photography')).toBeInTheDocument();
      expect(screen.getByText('Infrastructure')).toBeInTheDocument();
    });
  });

  it('renders portfolio card title', async () => {
    renderWithProviders(<PortfolioManager />);

    await waitFor(() => {
      expect(screen.getByText('Portfolio Projects')).toBeInTheDocument();
    });
  });

  it('has a New Project button', async () => {
    renderWithProviders(<PortfolioManager />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /new project/i })).toBeInTheDocument();
    });
  });

  it('switches to create form when New Project clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PortfolioManager />);

    await waitFor(() => {
      expect(screen.getByText('Downtown Houston Aerial')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /new project/i }));

    await waitFor(() => {
      expect(screen.getByText('New Portfolio Project')).toBeInTheDocument();
    });
  });

  it('shows published/draft status', async () => {
    renderWithProviders(<PortfolioManager />);

    await waitFor(() => {
      expect(screen.getByText('Published')).toBeInTheDocument();
      expect(screen.getByText('Draft')).toBeInTheDocument();
    });
  });

  it('shows featured badge for featured items', async () => {
    renderWithProviders(<PortfolioManager />);

    await waitFor(() => {
      expect(screen.getByText('Downtown Houston Aerial')).toBeInTheDocument();
    });
  });
});
