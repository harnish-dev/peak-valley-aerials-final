import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '@/test/test-utils';
import DashboardOverview from '../DashboardOverview';

const mockPortfolio = [
  { id: '1', published: true },
  { id: '2', published: false },
  { id: '3', published: true },
];
const mockBlogs = [
  { id: '1', published: true, title: 'Blog One', created_at: '2026-03-20T10:00:00Z' },
  { id: '2', published: false, title: 'Blog Two', created_at: '2026-03-19T10:00:00Z' },
];
const mockSubmissions = [
  { id: '1', status: 'new', full_name: 'John Doe', created_at: '2026-03-21T10:00:00Z' },
  { id: '2', status: 'contacted', full_name: 'Jane Smith', created_at: '2026-03-18T10:00:00Z' },
];
const mockNotifications = [
  { id: '1', read: false, message: 'New approval', created_at: '2026-03-22T10:00:00Z' },
  { id: '2', read: true, message: 'Old notification', created_at: '2026-03-15T10:00:00Z' },
];

vi.mock('@/integrations/supabase/client', () => {
  const createChain = (data: unknown[], count: number) => {
    const obj: Record<string, unknown> = {};
    obj.select = vi.fn().mockImplementation((_sel: string, opts?: { count?: string; head?: boolean }) => {
      if (opts?.head) {
        return { ...obj, data: null, count, error: null, then: vi.fn().mockImplementation((r) => r({ data: null, count, error: null })) };
      }
      return obj;
    });
    obj.eq = vi.fn().mockReturnValue(obj);
    obj.order = vi.fn().mockReturnValue(obj);
    obj.then = vi.fn().mockImplementation((resolve) => resolve({ data, count, error: null }));
    return obj;
  };

  return {
    supabase: {
      from: vi.fn().mockImplementation((table: string) => {
        switch (table) {
          case 'client_projects': return createChain([], 5);
          case 'portfolio_projects': return createChain(mockPortfolio, mockPortfolio.length);
          case 'blog_posts': return createChain(mockBlogs, mockBlogs.length);
          case 'contact_submissions': return createChain(mockSubmissions, mockSubmissions.length);
          case 'notifications': return createChain(mockNotifications, mockNotifications.length);
          default: return createChain([], 0);
        }
      }),
    },
  };
});

describe('DashboardOverview', () => {
  it('renders all 5 stat cards', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      // "Client Projects" appears in both stat card and quick actions, so use getAllByText
      expect(screen.getAllByText('Client Projects').length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText('Portfolio Items')).toBeInTheDocument();
      expect(screen.getByText('Blog Posts')).toBeInTheDocument();
      // "Quote Requests" also appears in stat card and quick actions
      expect(screen.getAllByText('Quote Requests').length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText('Notifications')).toBeInTheDocument();
    });
  });

  it('displays correct project count', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      // 5 client projects
      expect(screen.getByText('5')).toBeInTheDocument();
    });
  });

  it('displays portfolio published/total ratio', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      // 2 published / 3 total
      expect(screen.getByText('2/3')).toBeInTheDocument();
    });
  });

  it('displays blog published/total ratio', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      // 1 published / 2 total
      expect(screen.getByText('1/2')).toBeInTheDocument();
    });
  });

  it('shows new badge for quote requests', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      expect(screen.getByText('1 new')).toBeInTheDocument();
    });
  });

  it('shows unread badge for notifications', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      expect(screen.getByText('1 unread')).toBeInTheDocument();
    });
  });

  it('renders recent activity section', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      expect(screen.getByText('Recent Activity')).toBeInTheDocument();
    });
  });

  it('renders quick actions section', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      expect(screen.getByText('Quick Actions')).toBeInTheDocument();
      expect(screen.getByText('Blog & SEO')).toBeInTheDocument();
    });
  });

  it('shows recent activity items sorted by date', async () => {
    renderWithProviders(<DashboardOverview />);

    await waitFor(() => {
      // The most recent items should appear: notification from 3/22, submission from 3/21, blog from 3/20
      expect(screen.getByText('New approval')).toBeInTheDocument();
      expect(screen.getByText('Quote from John Doe')).toBeInTheDocument();
      expect(screen.getByText('Blog One')).toBeInTheDocument();
    });
  });
});
