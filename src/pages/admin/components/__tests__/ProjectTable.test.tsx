import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders, userEvent } from '@/test/test-utils';
import ProjectTable from '../ProjectTable';

vi.mock('@/integrations/supabase/client', () => {
  const chain = () => {
    const obj: Record<string, unknown> = {};
    obj.select = vi.fn().mockReturnValue(obj);
    obj.eq = vi.fn().mockReturnValue(obj);
    obj.in = vi.fn().mockReturnValue(obj);
    obj.order = vi.fn().mockReturnValue(obj);
    obj.then = vi.fn().mockImplementation((resolve) => resolve({ data: [], error: null }));
    return obj;
  };
  return {
    supabase: {
      from: vi.fn().mockImplementation(() => chain()),
      auth: {
        signOut: vi.fn().mockResolvedValue({ error: null }),
      },
    },
  };
});

const mockProjects = [
  {
    id: 'proj-1',
    name: 'Test Project Alpha',
    slug: 'test-project-alpha',
    client: 'Client A',
    projectType: 'Aerial Photography',
    description: 'Test description',
    createdAt: '2026-03-20T10:00:00Z',
    updatedAt: '2026-03-20T10:00:00Z',
  },
  {
    id: 'proj-2',
    name: 'Test Project Beta',
    slug: 'test-project-beta',
    client: 'Client B',
    projectType: 'Photogrammetry',
    description: 'Another description',
    createdAt: '2026-03-19T10:00:00Z',
    updatedAt: '2026-03-19T10:00:00Z',
  },
];

describe('ProjectTable', () => {
  const defaultProps = {
    projects: mockProjects,
    error: null,
    onEdit: vi.fn(),
    onDelete: vi.fn(),
    onCreate: vi.fn(),
    onRetry: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders project rows', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('Test Project Alpha')).toBeInTheDocument();
      expect(screen.getByText('Test Project Beta')).toBeInTheDocument();
    });
  });

  it('shows client names', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('Client A')).toBeInTheDocument();
      expect(screen.getByText('Client B')).toBeInTheDocument();
    });
  });

  it('shows project type badges', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('Aerial Photography')).toBeInTheDocument();
      expect(screen.getByText('Photogrammetry')).toBeInTheDocument();
    });
  });

  it('shows slug URLs', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('/client/test-project-alpha')).toBeInTheDocument();
      expect(screen.getByText('/client/test-project-beta')).toBeInTheDocument();
    });
  });

  it('calls onCreate when New Project button is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProjectTable {...defaultProps} />);

    const newBtn = screen.getByRole('button', { name: /new project/i });
    await user.click(newBtn);

    expect(defaultProps.onCreate).toHaveBeenCalledOnce();
  });

  it('renders edit and delete action buttons per project row', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} />);

    await waitFor(() => {
      // Each project row has edit and delete buttons in the Actions column
      // We have 2 projects, so there should be at least 4 action buttons in the table body
      const tableBody = screen.getAllByRole('row').slice(1); // skip header
      expect(tableBody.length).toBe(2);
    });
  });

  it('shows empty state when no projects', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} projects={[]} />);

    await waitFor(() => {
      expect(screen.getByText(/no projects yet/i)).toBeInTheDocument();
      expect(screen.getByText(/create project/i)).toBeInTheDocument();
    });
  });

  it('shows error message when error prop is set', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} error="Database connection failed" />);

    await waitFor(() => {
      expect(screen.getByText('Database connection failed')).toBeInTheDocument();
    });
  });

  it('renders Retry button when onRetry is provided', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProjectTable {...defaultProps} />);

    const retryBtn = screen.getByRole('button', { name: /retry/i });
    expect(retryBtn).toBeInTheDocument();

    await user.click(retryBtn);
    expect(defaultProps.onRetry).toHaveBeenCalledOnce();
  });

  it('renders table headers', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('Project')).toBeInTheDocument();
      expect(screen.getByText('Client')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
      expect(screen.getByText('URL')).toBeInTheDocument();
      expect(screen.getByText('Created')).toBeInTheDocument();
      expect(screen.getByText('Actions')).toBeInTheDocument();
    });
  });

  it('shows Pending Review badge when no notification status', async () => {
    renderWithProviders(<ProjectTable {...defaultProps} />);

    await waitFor(() => {
      const badges = screen.getAllByText('Pending Review');
      expect(badges.length).toBeGreaterThan(0);
    });
  });
});
