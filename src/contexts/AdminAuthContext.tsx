import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';


const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
const INIT_FALLBACK_MS = 10000; // 10 seconds — generous for slow networks
const ACTIVITY_DEBOUNCE_MS = 5000; // Debounce activity events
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
  const activityDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isAuthorizedRef = useRef(false);
  const mountedRef = useRef(true);
  const checkAdminPromise = useRef<Promise<void> | null>(null);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep ref in sync with state so event handlers read current value
  useEffect(() => {
    isAuthorizedRef.current = isAuthorized;
  }, [isAuthorized]);

  // Track mount status to prevent setState on unmounted component
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const clearAdminStorage = useCallback(() => {
    try {
      localStorage.removeItem(DASHBOARD_STATE_KEY);
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const checkAdmin = useCallback(async (retryCount = 0): Promise<void> => {
    // Chain onto existing check to prevent concurrent DB queries
    if (checkAdminPromise.current && retryCount === 0) {
      return checkAdminPromise.current;
    }

    const doCheck = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!mountedRef.current) return;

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

        if (!mountedRef.current) return;

        if (dbErr) {
          console.error('Admin whitelist check failed:', dbErr.message);
          if (retryCount < 1) {
            await new Promise<void>((r) => {
              retryTimer.current = setTimeout(() => {
                retryTimer.current = null;
                r();
              }, 1000);
            });
            if (!mountedRef.current) return;
            return checkAdmin(retryCount + 1);
          }
          setError('Could not verify admin access. Please try again.');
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
        if (!mountedRef.current) return;
        if (retryCount < 1) {
          await new Promise<void>((r) => {
            retryTimer.current = setTimeout(() => {
              retryTimer.current = null;
              r();
            }, 1000);
          });
          if (!mountedRef.current) return;
          return checkAdmin(retryCount + 1);
        }
        setIsAuthorized(false);
        setError('Verification failed. Please check your connection and try again.');
      } finally {
        if (retryCount === 0) {
          checkAdminPromise.current = null;
        }
      }
    };

    const promise = doCheck();
    if (retryCount === 0) {
      checkAdminPromise.current = promise;
    }
    return promise;
  }, []);

  const clearInactivityTimer = useCallback(() => {
    if (inactivityTimer.current) {
      clearTimeout(inactivityTimer.current);
      inactivityTimer.current = null;
    }
  }, []);

  const resetInactivityTimer = useCallback(() => {
    clearInactivityTimer();
    inactivityTimer.current = setTimeout(async () => {
      if (!mountedRef.current) return;
      console.log('[AdminAuth] Inactivity timeout — signing out');
      setIsAuthorized(false);
      setAdminEmail(null);
      setError('Session expired due to inactivity. Please sign in again.');
      clearAdminStorage();
      await supabase.auth.signOut();
    }, INACTIVITY_TIMEOUT_MS);
  }, [clearAdminStorage, clearInactivityTimer]);

  useEffect(() => {
    if (!isAuthorized) {
      clearInactivityTimer();
      return;
    }

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'] as const;
    // Debounce activity events to avoid excessive timer resets
    const handler = () => {
      if (activityDebounce.current) return;
      activityDebounce.current = setTimeout(() => {
        activityDebounce.current = null;
      }, ACTIVITY_DEBOUNCE_MS);
      resetInactivityTimer();
    };
    events.forEach((eventName) => document.addEventListener(eventName, handler, { passive: true }));
    resetInactivityTimer();

    return () => {
      events.forEach((eventName) => document.removeEventListener(eventName, handler));
      clearInactivityTimer();
      if (activityDebounce.current) {
        clearTimeout(activityDebounce.current);
        activityDebounce.current = null;
      }
    };
  }, [isAuthorized, resetInactivityTimer, clearInactivityTimer]);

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
          // Skip redundant checkAdmin on TOKEN_REFRESHED if already authorized
          if (event === 'TOKEN_REFRESHED' && isAuthorizedRef.current) {
            setIsLoading(false);
            setIsInitialized(true);
            return;
          }
          setIsLoading(true);
          setError(null); // Clear any previous error before checking
          await checkAdmin();
          // Only set loading/initialized AFTER checkAdmin completes
          if (mountedRef.current) {
            setIsLoading(false);
            setIsInitialized(true);
          }
        } else if (event === 'INITIAL_SESSION') {
          // Check if this is an OAuth redirect — hash contains access_token
          // In that case, Supabase hasn't exchanged the token yet, so session is null.
          // Wait for the SIGNED_IN event instead of showing the login form.
          const isOAuthCallback = window.location.hash.includes('access_token');
          if (isOAuthCallback) {
            console.log('[AdminAuth] OAuth callback detected, waiting for SIGNED_IN...');
            setIsLoading(true);
            return; // Don't set initialized yet — SIGNED_IN will fire shortly
          }
          // No session on initial load — just show sign-in form, no error
          setIsAuthorized(false);
          setAdminEmail(null);
          setIsLoading(false);
          setIsInitialized(true);
        }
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

        if (!mountedRef.current) return;

        if (!session) {
          if (isAuthorizedRef.current) {
            setIsAuthorized(false);
            setAdminEmail(null);
            setError('Your session has expired. Please sign in again.');
            clearAdminStorage();
          }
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
      if (retryTimer.current) {
        clearTimeout(retryTimer.current);
        retryTimer.current = null;
      }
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

      // If signInWithOAuth returns (no redirect), it means there was an error
      if (oauthError) {
        setError(oauthError.message || 'Google sign-in failed.');
        setIsLoading(false);
      }
      // If no error but also no redirect, the browser should navigate away.
      // Don't set isLoading=false here — the page will unmount during redirect.
    } catch (err) {
      console.error('Sign-in error:', err);
      setError('Google sign-in failed. Please try again.');
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    clearInactivityTimer();
    setIsAuthorized(false);
    setAdminEmail(null);
    setError(null);
    clearAdminStorage();
    await supabase.auth.signOut();
  }, [clearAdminStorage, clearInactivityTimer]);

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
