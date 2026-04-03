import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, LogOut, Mail, MapPin, Calendar, ArrowRight, Camera } from 'lucide-react';
import pvaLogo from '@/assets/pva-logo.png';

interface ProjectSummary {
  id: string;
  slug: string;
  name: string;
  client: string | null;
  projectType: string | null;
  description: string | null;
  location: string | null;
  date: string | null;
  heroImage: string | null;
}

type PortalState = 'loading' | 'sign-in' | 'checking' | 'dashboard' | 'error';

const ClientPortalLogin = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<PortalState>('loading');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [magicLinkEmail, setMagicLinkEmail] = useState('');
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [magicLinkLoading, setMagicLinkLoading] = useState(false);
  const [magicLinkError, setMagicLinkError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setState('checking');
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setState('sign-in');
        return;
      }

      setUserEmail(session.user.email || null);

      // Client-side timeout to prevent infinite hang on edge function cold starts
      const EDGE_FN_TIMEOUT = 15000;
      const invokePromise = supabase.functions.invoke('get-user-projects', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      const timeoutPromise = new Promise<{ data: null; error: Error }>((resolve) =>
        setTimeout(() => resolve({ data: null, error: new Error('Request timed out') }), EDGE_FN_TIMEOUT)
      );

      const { data, error } = await Promise.race([invokePromise, timeoutPromise]);

      if (error) {
        console.error('Failed to fetch projects:', error);
        setState('error');
        return;
      }

      setProjects(data?.projects || []);
      setState('dashboard');
    } catch {
      setState('error');
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (cancelled) return;
        if (session) {
          await fetchProjects();
        } else {
          setState('sign-in');
        }
      } catch {
        if (!cancelled) setState('sign-in');
      }
    };
    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (cancelled) return;
        if (event === 'SIGNED_IN' && session) {
          await fetchProjects();
        } else if (event === 'SIGNED_OUT') {
          setState('sign-in');
          setUserEmail(null);
          setProjects([]);
        }
      }
    );

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [fetchProjects]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    try {
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.href },
      });
    } catch {
      setState('error');
    }
    setIsSigningIn(false);
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = magicLinkEmail.trim();
    if (!trimmed) return;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setMagicLinkError('Please enter a valid email address.');
      return;
    }
    setMagicLinkLoading(true);
    setMagicLinkError(null);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: trimmed,
        options: { emailRedirectTo: window.location.href },
      });
      if (error) {
        setMagicLinkError(error.message);
      } else {
        setMagicLinkSent(true);
      }
    } catch {
      setMagicLinkError('Something went wrong. Please try again.');
    }
    setMagicLinkLoading(false);
  };

  const handleSignOut = async () => {
    // Clear all portal caches for this user
    try {
      const keys = Object.keys(localStorage);
      keys.forEach((key) => {
        if (key.startsWith('portal-access-')) {
          localStorage.removeItem(key);
          sessionStorage.removeItem(key);
        }
      });
    } catch {
      // ignore storage errors
    }
    await supabase.auth.signOut();
    setState('sign-in');
    setUserEmail(null);
    setProjects([]);
    setMagicLinkEmail('');
    setMagicLinkSent(false);
    setMagicLinkError(null);
  };

  // Loading state
  if (state === 'loading' || state === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your projects...</p>
        </div>
      </div>
    );
  }

  // Sign-in screen
  if (state === 'sign-in') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center pb-2">
            <div className="flex justify-center mb-4">
              <img src={pvaLogo} alt="Peak Valley Aerials" className="h-16 w-auto" />
            </div>
            <CardTitle className="text-xl">Client Portal</CardTitle>
            <CardDescription className="text-base mt-2">
              Sign in to access your project dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleSignIn} className="w-full" disabled={isSigningIn}>
              {isSigningIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in with Google'
              )}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or</span>
              </div>
            </div>

            {magicLinkSent ? (
              <div className="text-center space-y-2 py-2">
                <Mail className="h-8 w-8 text-primary mx-auto" />
                <p className="text-sm font-medium text-foreground">Check your email</p>
                <p className="text-xs text-muted-foreground">
                  We sent a sign-in link to <span className="font-medium">{magicLinkEmail}</span>
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { setMagicLinkSent(false); setMagicLinkEmail(''); }}
                >
                  Use a different email
                </Button>
              </div>
            ) : (
              <form onSubmit={handleMagicLink} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={magicLinkEmail}
                  onChange={(e) => setMagicLinkEmail(e.target.value)}
                  required
                />
                {magicLinkError && (
                  <p className="text-xs text-destructive">{magicLinkError}</p>
                )}
                <Button type="submit" variant="outline" className="w-full" disabled={magicLinkLoading}>
                  {magicLinkLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail className="mr-2 h-4 w-4" />
                      Sign in with Email
                    </>
                  )}
                </Button>
              </form>
            )}

            <p className="text-center text-xs text-muted-foreground">
              Use the same Google account or email that was shared with you by Peak Valley Aerials.
            </p>

            <div className="pt-2 border-t border-border">
              <Button variant="ghost" className="w-full text-sm" asChild>
                <Link to="/">Back to Website</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error
  if (state === 'error') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center pb-2">
            <div className="flex justify-center mb-4">
              <img src={pvaLogo} alt="Peak Valley Aerials" className="h-16 w-auto" />
            </div>
            <CardTitle className="text-xl">Something went wrong</CardTitle>
            <CardDescription className="text-base mt-2">
              We could not load your projects. Please try again.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button onClick={fetchProjects} className="w-full">
              Try Again
            </Button>
            <Button variant="ghost" className="w-full" asChild>
              <Link to="/">Back to Website</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Dashboard - show projects
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={pvaLogo} alt="Peak Valley Aerials" className="h-10 w-auto" />
            <span className="text-sm font-medium text-muted-foreground hidden sm:block">Client Portal</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">{userEmail}</span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Projects</h1>
          <p className="text-muted-foreground">
            Select a project to view deliverables, photos, maps, and documentation.
          </p>
        </div>

        {projects.length === 0 ? (
          <Card className="max-w-lg mx-auto">
            <CardContent className="p-8 text-center">
              <Camera className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No projects yet</h3>
              <p className="text-muted-foreground mb-6">
                You don't have any projects assigned to your account yet. If you believe this is an error, please contact our team.
              </p>
              <Button variant="outline" asChild>
                <a href="mailto:info@peakvalleyaerials.com">Contact Support</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/client/${project.slug}`}
                className="group"
              >
                <Card className="overflow-hidden border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    {project.heroImage ? (
                      <img
                        src={project.heroImage}
                        alt={project.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Camera className="w-12 h-12 text-muted-foreground/30" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    {project.projectType && (
                      <p className="text-sm text-primary font-medium mb-2">{project.projectType}</p>
                    )}
                    {project.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{project.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {project.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />{project.location}
                        </span>
                      )}
                      {project.date && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />{project.date}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-end">
                      <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        Open Project <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientPortalLogin;
