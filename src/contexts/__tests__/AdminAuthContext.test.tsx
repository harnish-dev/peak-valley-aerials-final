import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { AdminAuthProvider, useAdminAuthContext } from '../AdminAuthContext';

// Use vi.hoisted to define mocks that can be referenced in vi.mock factory
const mocks = vi.hoisted(() => ({
  getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
  onAuthStateChange: vi.fn().mockReturnValue({
    data: { subscription: { unsubscribe: vi.fn() } },
  }),
  signInWithOAuth: vi.fn().mockResolvedValue({ error: null }),
  signOut: vi.fn().mockResolvedValue({ error: null }),
  fromSelect: vi.fn(),
}));

vi.mock('@/integrations/supabase/client', () => {
  const chain = () => {
    const obj: Record<string, unknown> = {};
    obj.select = mocks.fromSelect.mockReturnValue(obj);
    obj.eq = vi.fn().mockReturnValue(obj);
    obj.maybeSingle = vi.fn().mockResolvedValue({ data: { email: 'admin@test.com' }, error: null });
    return obj;
  };

  return {
    supabase: {
      from: vi.fn().mockImplementation(() => chain()),
      auth: {
        getSession: mocks.getSession,
        onAuthStateChange: mocks.onAuthStateChange,
        signInWithOAuth: mocks.signInWithOAuth,
        signOut: mocks.signOut,
      },
    },
  };
});

describe('AdminAuthContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('provides initial state with loading', async () => {
    const { result } = renderHook(() => useAdminAuthContext(), {
      wrapper: AdminAuthProvider,
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isAuthorized).toBe(false);
  });

  it('initializes via fallback timeout when no auth events fire', async () => {
    const { result } = renderHook(() => useAdminAuthContext(), {
      wrapper: AdminAuthProvider,
    });

    act(() => {
      vi.advanceTimersByTime(11000);
    });

    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
      expect(result.current.isLoading).toBe(false);
    });
  });

  it('handles sign-in by calling signInWithOAuth', async () => {
    const { result } = renderHook(() => useAdminAuthContext(), {
      wrapper: AdminAuthProvider,
    });

    act(() => {
      vi.advanceTimersByTime(11000);
    });

    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });

    await act(async () => {
      await result.current.signIn();
    });

    expect(mocks.signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: expect.objectContaining({ redirectTo: expect.stringContaining('/admin/login') }),
    });
  });

  it('handles sign-out and clears state', async () => {
    const { result } = renderHook(() => useAdminAuthContext(), {
      wrapper: AdminAuthProvider,
    });

    act(() => {
      vi.advanceTimersByTime(11000);
    });

    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });

    await act(async () => {
      await result.current.signOut();
    });

    expect(mocks.signOut).toHaveBeenCalled();
    expect(result.current.isAuthorized).toBe(false);
    expect(result.current.adminEmail).toBe(null);
  });

  it('clears localStorage on sign out', async () => {
    localStorage.setItem('admin-dashboard-state', '{"isCreating":true}');
    localStorage.setItem('admin-project-form-draft', '{"name":"test"}');

    const { result } = renderHook(() => useAdminAuthContext(), {
      wrapper: AdminAuthProvider,
    });

    act(() => {
      vi.advanceTimersByTime(11000);
    });

    await waitFor(() => {
      expect(result.current.isInitialized).toBe(true);
    });

    await act(async () => {
      await result.current.signOut();
    });

    expect(localStorage.getItem('admin-dashboard-state')).toBeNull();
    expect(localStorage.getItem('admin-project-form-draft')).toBeNull();
  });

  it('throws error when used outside provider', () => {
    expect(() => {
      renderHook(() => useAdminAuthContext());
    }).toThrow('useAdminAuthContext must be used within AdminAuthProvider');
  });

  it('subscribes to auth state changes on mount', () => {
    renderHook(() => useAdminAuthContext(), {
      wrapper: AdminAuthProvider,
    });

    expect(mocks.onAuthStateChange).toHaveBeenCalled();
  });
});
