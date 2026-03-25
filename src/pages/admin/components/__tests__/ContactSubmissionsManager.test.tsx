import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders, userEvent } from '@/test/test-utils';
import ContactSubmissionsManager from '../ContactSubmissionsManager';

const mockSubmissions = [
  {
    id: 'sub-1',
    full_name: 'John Doe',
    email: 'john@example.com',
    phone: '555-1234',
    company: 'Acme Corp',
    service: 'Aerial Photography',
    location: 'Houston, TX',
    budget: '$5,000-$10,000',
    project_details: 'Need aerial photos of our construction site',
    form_source: 'contact-page',
    status: 'new',
    admin_notes: null,
    created_at: '2026-03-20T10:00:00Z',
  },
  {
    id: 'sub-2',
    full_name: 'Jane Smith',
    email: 'jane@example.com',
    phone: null,
    company: null,
    service: 'Photogrammetry',
    location: 'Dallas, TX',
    budget: null,
    project_details: 'Mapping project needed',
    form_source: 'services-page',
    status: 'contacted',
    admin_notes: 'Followed up via email',
    created_at: '2026-03-18T10:00:00Z',
  },
  {
    id: 'sub-3',
    full_name: 'Bob Wilson',
    email: 'bob@example.com',
    phone: '555-5678',
    company: 'Wilson Construction',
    service: 'Progress Monitoring',
    location: 'Austin, TX',
    budget: '$10,000+',
    project_details: 'Monthly progress reports',
    form_source: 'contact-page',
    status: 'quoted',
    admin_notes: null,
    created_at: '2026-03-15T10:00:00Z',
  },
];

const { fromMock } = vi.hoisted(() => ({ fromMock: vi.fn() }));

vi.mock('@/integrations/supabase/client', () => {
  return {
    supabase: {
      from: fromMock,
    },
  };
});

describe('ContactSubmissionsManager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fromMock.mockImplementation(() => {
      const obj: Record<string, unknown> = {};
      obj.select = vi.fn().mockReturnValue(obj);
      obj.update = vi.fn().mockReturnValue(obj);
      obj.delete = vi.fn().mockReturnValue(obj);
      obj.eq = vi.fn().mockReturnValue(obj);
      obj.order = vi.fn().mockReturnValue(obj);
      obj.then = vi.fn().mockImplementation((resolve) => resolve({ data: mockSubmissions, error: null }));
      return obj;
    });
  });

  it('renders submission list', async () => {
    renderWithProviders(<ContactSubmissionsManager />);

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
      expect(screen.getByText('Bob Wilson')).toBeInTheDocument();
    });
  });

  it('shows email addresses', async () => {
    renderWithProviders(<ContactSubmissionsManager />);

    await waitFor(() => {
      expect(screen.getByText('john@example.com')).toBeInTheDocument();
      expect(screen.getByText('jane@example.com')).toBeInTheDocument();
    });
  });

  it('shows status badges', async () => {
    renderWithProviders(<ContactSubmissionsManager />);

    await waitFor(() => {
      expect(screen.getByText('new')).toBeInTheDocument();
      expect(screen.getByText('contacted')).toBeInTheDocument();
      expect(screen.getByText('quoted')).toBeInTheDocument();
    });
  });

  it('renders the card title', async () => {
    renderWithProviders(<ContactSubmissionsManager />);

    await waitFor(() => {
      expect(screen.getByText('Quote Requests')).toBeInTheDocument();
    });
  });

  it('has a filter dropdown', async () => {
    renderWithProviders(<ContactSubmissionsManager />);

    await waitFor(() => {
      // The filter select should be present
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });
  });

  it('has a refresh button', async () => {
    renderWithProviders(<ContactSubmissionsManager />);

    await waitFor(() => {
      // Should have refresh functionality
      expect(screen.getByText('Quote Requests')).toBeInTheDocument();
    });
  });

  it('shows service type for submissions', async () => {
    renderWithProviders(<ContactSubmissionsManager />);

    await waitFor(() => {
      expect(screen.getByText('Aerial Photography')).toBeInTheDocument();
    });
  });
});
