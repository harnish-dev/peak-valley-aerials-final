import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders, userEvent } from '@/test/test-utils';
import ProjectForm from '../ProjectForm';

vi.mock('@/integrations/supabase/client', () => {
  return {
    supabase: {
      from: vi.fn().mockImplementation(() => {
        const obj: Record<string, unknown> = {};
        obj.select = vi.fn().mockReturnValue(obj);
        obj.insert = vi.fn().mockReturnValue(obj);
        obj.update = vi.fn().mockReturnValue(obj);
        obj.delete = vi.fn().mockReturnValue(obj);
        obj.eq = vi.fn().mockReturnValue(obj);
        obj.order = vi.fn().mockReturnValue(obj);
        obj.then = vi.fn().mockImplementation((resolve) => resolve({ data: [], error: null }));
        return obj;
      }),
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

describe('ProjectForm', () => {
  const defaultProps = {
    project: null,
    onSave: vi.fn(),
    onCancel: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('renders the form with basic info section', async () => {
    renderWithProviders(<ProjectForm {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText(/project name/i)).toBeInTheDocument();
    });
  });

  it('renders cancel button', async () => {
    renderWithProviders(<ProjectForm {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
    });
  });

  it('calls onCancel when cancel button clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProjectForm {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /cancel/i }));
    expect(defaultProps.onCancel).toHaveBeenCalledOnce();
  });

  it('renders submit button', async () => {
    renderWithProviders(<ProjectForm {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /create project/i })).toBeInTheDocument();
    });
  });

  it('shows "Create New Project" title for new project', async () => {
    renderWithProviders(<ProjectForm {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('Create New Project')).toBeInTheDocument();
    });
  });

  it('shows "Edit" title when editing existing project', async () => {
    const existingProject = {
      id: 'proj-1',
      name: 'Existing Project',
      slug: 'existing-project',
      client: 'Test Client',
      projectType: 'Aerial Photography',
      description: 'Test desc',
      createdAt: '2026-03-20T10:00:00Z',
      updatedAt: '2026-03-20T10:00:00Z',
    };

    renderWithProviders(<ProjectForm {...defaultProps} project={existingProject} />);

    await waitFor(() => {
      expect(screen.getByText(/edit.*project/i)).toBeInTheDocument();
    });
  });

  it('populates form fields when editing an existing project', async () => {
    const existingProject = {
      id: 'proj-1',
      name: 'Existing Project',
      slug: 'existing-project',
      client: 'Test Client',
      projectType: 'Aerial Photography',
      description: 'Test description here',
      createdAt: '2026-03-20T10:00:00Z',
      updatedAt: '2026-03-20T10:00:00Z',
    };

    renderWithProviders(<ProjectForm {...defaultProps} project={existingProject} />);

    await waitFor(() => {
      expect(screen.getByDisplayValue('Existing Project')).toBeInTheDocument();
      expect(screen.getByDisplayValue('existing-project')).toBeInTheDocument();
    });
  });
});
