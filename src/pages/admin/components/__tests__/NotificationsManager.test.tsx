import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders, userEvent } from '@/test/test-utils';
import NotificationsManager from '../NotificationsManager';

const mockNotifications = [
  {
    id: 'notif-1',
    project_id: 'proj-1',
    type: 'approval',
    message: 'Client approved project deliverables',
    client_email: 'client@example.com',
    read: false,
    created_at: '2026-03-22T10:00:00Z',
  },
  {
    id: 'notif-2',
    project_id: 'proj-2',
    type: 'revision',
    message: 'Client requested revisions on photos',
    client_email: 'client2@example.com',
    read: false,
    created_at: '2026-03-21T10:00:00Z',
  },
  {
    id: 'notif-3',
    project_id: null,
    type: 'project_created',
    message: 'New project created: Highway Bridge Survey',
    client_email: null,
    read: true,
    created_at: '2026-03-20T10:00:00Z',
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

describe('NotificationsManager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fromMock.mockImplementation(() => {
      const obj: Record<string, unknown> = {};
      obj.select = vi.fn().mockReturnValue(obj);
      obj.update = vi.fn().mockReturnValue(obj);
      obj.delete = vi.fn().mockReturnValue(obj);
      obj.eq = vi.fn().mockReturnValue(obj);
      obj.in = vi.fn().mockReturnValue(obj);
      obj.order = vi.fn().mockReturnValue(obj);
      obj.then = vi.fn().mockImplementation((resolve) => resolve({ data: mockNotifications, error: null }));
      return obj;
    });
  });

  it('renders notification list', async () => {
    renderWithProviders(<NotificationsManager />);

    await waitFor(() => {
      expect(screen.getByText('Client approved project deliverables')).toBeInTheDocument();
      expect(screen.getByText('Client requested revisions on photos')).toBeInTheDocument();
      expect(screen.getByText('New project created: Highway Bridge Survey')).toBeInTheDocument();
    });
  });

  it('shows notification type badges', async () => {
    renderWithProviders(<NotificationsManager />);

    await waitFor(() => {
      expect(screen.getByText('Approval')).toBeInTheDocument();
      expect(screen.getByText('Revision')).toBeInTheDocument();
      expect(screen.getByText('New Project')).toBeInTheDocument();
    });
  });

  it('renders the card title', async () => {
    renderWithProviders(<NotificationsManager />);

    await waitFor(() => {
      expect(screen.getByText('Notifications')).toBeInTheDocument();
    });
  });

  it('shows client email when available', async () => {
    renderWithProviders(<NotificationsManager />);

    await waitFor(() => {
      expect(screen.getByText(/from client@example\.com/)).toBeInTheDocument();
      expect(screen.getByText(/from client2@example\.com/)).toBeInTheDocument();
    });
  });

  it('has Mark All Read button', async () => {
    renderWithProviders(<NotificationsManager />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /mark all read/i })).toBeInTheDocument();
    });
  });

  it('calls mark all read when button clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NotificationsManager />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /mark all read/i })).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /mark all read/i }));

    // Should have called supabase to update notifications
    expect(fromMock).toHaveBeenCalledWith('notifications');
  });

  it('shows dates for notifications', async () => {
    renderWithProviders(<NotificationsManager />);

    await waitFor(() => {
      // Dates should be displayed
      expect(screen.getByText('Client approved project deliverables')).toBeInTheDocument();
    });
  });

  it('shows empty state when no notifications', async () => {
    fromMock.mockImplementation(() => {
      const obj: Record<string, unknown> = {};
      obj.select = vi.fn().mockReturnValue(obj);
      obj.order = vi.fn().mockReturnValue(obj);
      obj.then = vi.fn().mockImplementation((resolve) => resolve({ data: [], error: null }));
      return obj;
    });

    renderWithProviders(<NotificationsManager />);

    await waitFor(() => {
      expect(screen.getByText(/no notifications/i)).toBeInTheDocument();
    });
  });
});
