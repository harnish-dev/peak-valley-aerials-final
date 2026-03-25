import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';


const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
const INIT_FALLBACK_MS = 10000; // 10 seconds — generous for slow networks
const DASHBOARD_STATE_KEY = 'admin-dashboard-state';
const DRAFT_KEY = 'admin-project-form-draft';

interface AdminAuthState {
  isAuthorized: boolean;
  isInitialized: boolean;
  isLoading: boolean;
  error: string | null;
  adminEmail: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthState | null>(null);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const inactivityTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isCheckingAdmin = useRef(false);
  const isAuthorizedRef = useRef(false);

  // Keep ref in sync with state so event handlers read current value
  useEffect(() => {
    isAuthorizedRef.current = isAuthorized;
  }, [isAuthorized]);

  const clearAdminStorage = useCallback(() => {
    try {
      localStorage.removeItem(DASHBOARD_STATE_KEY);
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const checkAdmin = useCallback(async () => {
    if (isCheckingAdmin.current) return;
    isCheckingAdmin.current = true;

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user?.email) {
        setIsAuthorized(false);
        setAdminEmail(null);
        return;
      }

      const email = session.user.email.toLowerCase().trim();
      const { data, error: dbErr } = await supabase
        .from('admin_whitelist')
        .select('email')
        .eq('email', email)
        .maybeSingle();

      if (dbErr) {
        console.error('Admin whitelist check failed:', dbErr.message);
        setError('Could not verify admin access. Please check your connection.');
        setIsAuthorized(false);
        return;
      }

      if (data?.email) {
        setIsAuthorized(true);
        setAdminEmail(email);
        setError(null);
      } else {
        setIsAuthorized(false);
        setAdminEmail(null);
        setError(`Access denied. ${email} is not an authorized admin.`);
        await supabase.auth.signOut();
      }
    } catch (err) {
      console.error('Admin verification error:', err);
      setIsAuthorized(false);
      setError('Verification failed. Please check your connection and try again.');
    } finally {
      isCheckingAdmin.current = false;
    }
  }, []);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
    inactivityTimer.current = setTimeout(async () => {
      console.log('[AdminAuth] Inactivity timeout — signing out');
      setIsAuthorized(false);
      setAdminEmail(null);
      setError('Session expired due to inactivity. Please sign in again.');
      clearAdminStorage();
      await supabase.auth.signOut();
    }, INACTIVITY_TIMEOUT_MS);
  }, [clearAdminStorage]);

  useEffect(() => {
    if (!isAuthorized) {
      if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
      return;
    }

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'] as const;
    const handler = () => resetInactivityTimer();
    events.forEach((eventName) => document.addEventListener(eventName, handler, { passive: true }));
    resetInactivityTimer();

    return () => {
      events.forEach((eventName) => document.removeEventListener(eventName, handler));
      if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
    };
  }, [isAuthorized, resetInactivityTimer]);

  // Auth listener — runs ONCE on mount, no re-subscription on state changes
  useEffect(() => {
    let fallbackFired = false;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('[AdminAuth] onAuthStateChange:', event, session?.user?.email);
      fallbackFired = true;

      if (event === 'SIGNED_OUT') {
        setIsAuthorized(false);
        setAdminEmail(null);
        setError(null);
        setIsLoading(false);
        setIsInitialized(true);
        clearAdminStorage();
        return;
      }

      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'INITIAL_SESSION') {
        if (session?.user) {
          setIsLoading(true);
          await checkAdmin();
        } else {
          setIsAuthorized(false);
          setAdminEmail(null);
        }

        setIsLoading(false);
        setIsInitialized(true);
      }
    });

    const fallback = setTimeout(() => {
      if (!fallbackFired) {
        console.log('[AdminAuth] Fallback timeout — no auth event received');
        setIsLoading(false);
        setIsInitialized(true);
      }
    }, INIT_FALLBACK_MS);

    const handleVisibility = async () => {
      if (document.visibilityState !== 'visible') return;

      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session) {
          if (isAuthorizedRef.current) {
            setIsAuthorized(false);
            setAdminEmail(null);
            setError('Your session has expired. Please sign in again.');
            clearAdminStorage();
          }
        } else if (isAuthorizedRef.current) {
          checkAdmin().catch(() => {});
        }
      } catch {
        console.warn('[AdminAuth] Visibility check failed (likely offline)');
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      subscription.unsubscribe();
      clearTimeout(fallback);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signIn = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/admin/login`,
        },
      });

      if (result.error) {
        setError(result.error instanceof Error ? result.error.message : 'Google sign-in failed.');
        setIsLoading(false);
        return;
      }

      setTimeout(() => setIsLoading(false), 15000);
    } catch (err) {
      console.error('Sign-in error:', err);
      setError('Google sign-in failed. Please try again.');
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setIsAuthorized(false);
    setAdminEmail(null);
    setError(null);
    clearAdminStorage();
    await supabase.auth.signOut();
  }, [clearAdminStorage]);

  return (
    <AdminAuthContext.Provider value={{
      isAuthorized, isInitialized, isLoading, error, adminEmail, signIn, signOut,
    }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuthContext = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuthContext must be used within AdminAuthProvider');
  return ctx;
};
