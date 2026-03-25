import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders, userEvent } from '@/test/test-utils';
import PageContentManager from '../PageContentManager';

const { mockPages } = vi.hoisted(() => ({
  mockPages: [
    {
      id: 'page-1',
      page_slug: 'home',
      hero_heading: 'Welcome to PVA',
      hero_subheading: 'Professional drone services',
      meta_title: 'Peak Valley Aerials',
      meta_description: 'Houston drone photography',
      sections: {
        services_heading: 'Our Services',
        services_subtitle: 'Professional aerial solutions',
        process_heading: 'Our Process',
      },
      updated_at: '2026-03-20T10:00:00Z',
    },
    {
      id: 'page-2',
      page_slug: 'about',
      hero_heading: 'About Us',
      hero_subheading: 'Our story',
      meta_title: 'About PVA',
      meta_description: 'Learn about us',
      sections: {
        mission_heading: 'Our Mission',
        mission_body: 'To provide the best aerial services',
      },
      updated_at: '2026-03-18T10:00:00Z',
    },
    {
      id: 'page-3',
      page_slug: 'services',
      hero_heading: 'Services',
      hero_subheading: 'What we offer',
      meta_title: null,
      meta_description: null,
      sections: {},
      updated_at: '2026-03-15T10:00:00Z',
    },
    {
      id: 'page-4',
      page_slug: 'contact',
      hero_heading: 'Contact Us',
      hero_subheading: 'Get in touch',
      meta_title: null,
      meta_description: null,
      sections: {},
      updated_at: '2026-03-12T10:00:00Z',
    },
    {
      id: 'page-5',
      page_slug: 'gallery',
      hero_heading: 'Gallery',
      hero_subheading: 'Our work',
      meta_title: null,
      meta_description: null,
      sections: {},
      updated_at: '2026-03-10T10:00:00Z',
    },
  ],
}));

// Mock the page content hooks
vi.mock('@/hooks/usePageContent', () => ({
  useAllPageContent: vi.fn().mockReturnValue({
    data: mockPages.map((p: Record<string, unknown>) => ({ ...p, sections: (p.sections as Record<string, string>) ?? {} })),
    isLoading: false,
  }),
  useUpdatePageContent: vi.fn().mockReturnValue({
    mutateAsync: vi.fn().mockResolvedValue(undefined),
    isPending: false,
  }),
}));

describe('PageContentManager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all 5 page buttons', async () => {
    renderWithProviders(<PageContentManager />);

    await waitFor(() => {
      expect(screen.getByText('Homepage')).toBeInTheDocument();
      expect(screen.getByText('About')).toBeInTheDocument();
      expect(screen.getByText('Services')).toBeInTheDocument();
      expect(screen.getByText('Contact')).toBeInTheDocument();
      expect(screen.getByText('Gallery')).toBeInTheDocument();
    });
  });

  it('renders the card title', async () => {
    renderWithProviders(<PageContentManager />);

    await waitFor(() => {
      expect(screen.getByText('Page Content')).toBeInTheDocument();
    });
  });

  it('shows page content fields when a page is selected', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PageContentManager />);

    await waitFor(() => {
      expect(screen.getByText('Homepage')).toBeInTheDocument();
    });

    await user.click(screen.getByText('Homepage'));

    await waitFor(() => {
      expect(screen.getByDisplayValue('Welcome to PVA')).toBeInTheDocument();
    });
  });

  it('shows hero heading and subheading fields', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PageContentManager />);

    await waitFor(() => {
      expect(screen.getByText('About')).toBeInTheDocument();
    });

    await user.click(screen.getByText('About'));

    await waitFor(() => {
      expect(screen.getByDisplayValue('About Us')).toBeInTheDocument();
      expect(screen.getByDisplayValue('Our story')).toBeInTheDocument();
    });
  });

  it('shows meta fields for selected page', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PageContentManager />);

    await waitFor(() => {
      expect(screen.getByText('Homepage')).toBeInTheDocument();
    });

    await user.click(screen.getByText('Homepage'));

    await waitFor(() => {
      expect(screen.getByDisplayValue('Peak Valley Aerials')).toBeInTheDocument();
      expect(screen.getByDisplayValue('Houston drone photography')).toBeInTheDocument();
    });
  });

  it('shows a save button when editing', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PageContentManager />);

    await waitFor(() => {
      expect(screen.getByText('Homepage')).toBeInTheDocument();
    });

    await user.click(screen.getByText('Homepage'));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument();
    });
  });
});
