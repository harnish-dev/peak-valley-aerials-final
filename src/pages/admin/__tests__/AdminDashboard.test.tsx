import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders, userEvent } from '@/test/test-utils';
import AdminDashboard from '../AdminDashboard';

// Mock supabase
vi.mock('@/integrations/supabase/client', () => {
  const chain = () => {
    const obj: Record<string, unknown> = {};
    obj.select = vi.fn().mockReturnValue(obj);
    obj.eq = vi.fn().mockReturnValue(obj);
    obj.in = vi.fn().mockReturnValue(obj);
    obj.order = vi.fn().mockReturnValue(obj);
    obj.maybeSingle = vi.fn().mockReturnValue(obj);
    obj.then = vi.fn().mockImplementation((resolve) => resolve({ data: [], count: 0, error: null }));
    return obj;
  };
  return {
    supabase: {
      from: vi.fn().mockImplementation(() => chain()),
      auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: { user: { email: 'admin@test.com' } } } }),
        onAuthStateChange: vi.fn().mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
        signOut: vi.fn().mockResolvedValue({ error: null }),
      },
      storage: {
        from: vi.fn().mockReturnValue({
          list: vi.fn().mockResolvedValue({ data: [], error: null }),
        }),
      },
    },
  };
});

// Mock admin auth
vi.mock('@/hooks/useAdminAuth', () => ({
  useAdminAuth: () => ({
    isAuthorized: true,
    isInitialized: true,
    isLoading: false,
    error: null,
    adminEmail: 'admin@test.com',
    signIn: vi.fn(),
    signOut: vi.fn(),
  }),
}));

vi.mock('@/contexts/AdminAuthContext', () => ({
  useAdminAuthContext: () => ({
    isAuthorized: true,
    isInitialized: true,
    isLoading: false,
    error: null,
    adminEmail: 'admin@test.com',
    signIn: vi.fn(),
    signOut: vi.fn(),
  }),
  AdminAuthProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// Mock the logo import
vi.mock('@/assets/pva-logo.png', () => ({ default: 'logo.png' }));

describe('AdminDashboard', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders all 7 tab triggers', async () => {
    renderWithProviders(<AdminDashboard />);

    await waitFor(() => {
      expect(screen.getByRole('tab', { name: /overview/i })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: /client projects/i })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: /portfolio/i })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: /blog/i })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: /page content/i })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: /quote requests/i })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: /notifications/i })).toBeInTheDocument();
    });
  });

  it('defaults to the Overview tab', async () => {
    renderWithProviders(<AdminDashboard />);

    await waitFor(() => {
      const overviewTab = screen.getByRole('tab', { name: /overview/i });
      expect(overviewTab).toHaveAttribute('data-state', 'active');
    });
  });

  it('switches tabs when clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AdminDashboard />);

    await waitFor(() => {
      expect(screen.getByRole('tab', { name: /blog/i })).toBeInTheDocument();
    });

    await user.click(screen.getByRole('tab', { name: /blog/i }));

    await waitFor(() => {
      expect(screen.getByRole('tab', { name: /blog/i })).toHaveAttribute('data-state', 'active');
    });
  });

  it('renders the admin layout with header elements', async () => {
    renderWithProviders(<AdminDashboard />);

    await waitFor(() => {
      expect(screen.getByText(/admin panel/i)).toBeInTheDocument();
      expect(screen.getByText('admin@test.com')).toBeInTheDocument();
    });
  });

  it('shows welcome message with admin name', async () => {
    renderWithProviders(<AdminDashboard />);

    await waitFor(() => {
      expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
    });
  });
});
