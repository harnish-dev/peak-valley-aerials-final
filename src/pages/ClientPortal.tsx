import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, ShieldX, LogOut, Mail, ArrowLeft } from 'lucide-react';
import pvaLogo from '@/assets/pva-logo.png';

import PortalHero from '@/components/portal/PortalHero';
import ProjectSummaryPanel from '@/components/portal/ProjectSummaryPanel';
import VideoEmbed from '@/components/portal/VideoEmbed';
import PortalGallery from '@/components/portal/PortalGallery';
import DownloadsSection from '@/components/portal/DownloadsSection';
import NotesInstructions from '@/components/portal/NotesInstructions';
import ContactSupport from '@/components/portal/ContactSupport';
import LidarSection from '@/components/portal/LidarSection';
import ReportsSection from '@/components/portal/ReportsSection';
import DriveLinksSection from '@/components/portal/DriveLinksSection';
import PortalFooter from '@/components/portal/PortalFooter';

// Lazy-load heavy components (Leaflet ~145KB, CompareSlider ~30KB)
const OrthomosaicMap = lazy(() => import('@/components/portal/OrthomosaicMap'));
const BeforeAfterSlider = lazy(() => import('@/components/portal/BeforeAfterSlider'));
const VirtualTourEmbed = lazy(() => import('@/components/portal/VirtualTourEmbed'));

type PortalState = 'loading' | 'sign-in' | 'checking' | 'authorized' | 'denied' | 'error';

const PORTAL_CACHE_MS = 30 * 60 * 1000; // 30 minutes

function readPortalCache(slug: string): any | null {
  try {
    // Try localStorage first (persists across tabs), fall back to sessionStorage
    const raw = localStorage.getItem(`portal-access-${slug}`) || sessionStorage.getItem(`portal-access-${slug}`);
    if (!raw) return null;
    const cached = JSON.parse(raw);
    if (cached.expiry > Date.now()) return cached.project;
    localStorage.removeItem(`portal-access-${slug}`);
    sessionStorage.removeItem(`portal-access-${slug}`);
    return null;
  } catch {
    return null;
  }
}

function writePortalCache(slug: string, project: any) {
  try {
    const payload = JSON.stringify({
      project,
      expiry: Date.now() + PORTAL_CACHE_MS,
    });
    // Write to both so cache persists across tabs and windows
    localStorage.setItem(`portal-access-${slug}`, payload);
    sessionStorage.setItem(`portal-access-${slug}`, payload);
  } catch {
    // ignore storage errors (e.g., quota exceeded, private browsing)
  }
}

function clearPortalCache(slug: string) {
  try {
    localStorage.removeItem(`portal-access-${slug}`);
    sessionStorage.removeItem(`portal-access-${slug}`);
  } catch {
    // ignore storage errors
  }
}

const ClientPortal = () => {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const slug = projectSlug || '';
  
  const [state, setState] = useState<PortalState>('loading');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [projectData, setProjectData] = useState<any>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [magicLinkEmail, setMagicLinkEmail] = useState('');
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [magicLinkLoading, setMagicLinkLoading] = useState(false);
  const [magicLinkError, setMagicLinkError] = useState<string | null>(null);
  const checkInFlight = useRef<Promise<void> | null>(null);

  const checkAccessAndFetch = useCallback(async (skipCache = false) => {
    // Deduplicate concurrent calls
    if (checkInFlight.current) return checkInFlight.current;

    const doCheck = async () => {
      // Check cache BEFORE showing loading state to prevent UI flash on tab return
      if (!skipCache) {
        const cached = readPortalCache(slug);
        if (cached) {
          setProjectData(cached);
          setState('authorized');
          // Silently re-validate in background
          supabase.auth.getSession().then(({ data: { session } }) => {
            if (session) {
              setUserEmail(session.user.email || null);
            } else {
              clearPortalCache(slug);
              setState('sign-in');
            }
          }).catch(() => {
            // Network error while authorized — keep showing cached content
          });
          return;
        }
      }

      // Don't show loading UI if we already have authorized data (background re-validation)
      setState((prev) => prev === 'authorized' ? prev : 'checking');
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          setState('sign-in');
          return;
        }

        setUserEmail(session.user.email || null);

        // Invoke edge function with a client-side timeout to prevent infinite hang
        // on cold starts or network issues
        const EDGE_FN_TIMEOUT = 15000; // 15s — generous for cold starts
        const invokePromise = supabase.functions.invoke('check-portal-access', {
          body: { slug },
          headers: { Authorization: `Bearer ${session.access_token}` },
        });
        const timeoutPromise = new Promise<{ data: null; error: Error }>((resolve) =>
          setTimeout(() => resolve({ data: null, error: new Error('Request timed out') }), EDGE_FN_TIMEOUT)
        );

        const { data, error } = await Promise.race([invokePromise, timeoutPromise]);

        if (error) {
          // Differentiate server/network errors from actual access denial
          const errorMsg = error.message || '';
          const isServerError =
            errorMsg.includes('timed out') ||
            errorMsg.includes('FunctionsHttpError') ||
            errorMsg.includes('FunctionsRelayError') ||
            errorMsg.includes('FunctionsFetchError') ||
            errorMsg.includes('Failed to fetch') ||
            errorMsg.includes('NetworkError') ||
            errorMsg.includes('500') ||
            errorMsg.includes('502') ||
            errorMsg.includes('503') ||
            errorMsg.includes('504');

          if (isServerError) {
            console.warn('[ClientPortal] Server error, showing retry:', errorMsg);
            // Fall back to cache if available
            const cached = readPortalCache(slug);
            if (cached) {
              setProjectData(cached);
              setState('authorized');
              return;
            }
            setState('error');
            return;
          }
          // Actual access denial from the edge function
          setState('denied');
          return;
        }

        if (!data?.project) {
          setState('denied');
          return;
        }

        writePortalCache(slug, data.project);
        setProjectData(data.project);
        setState('authorized');
      } catch {
        // On network error with existing project data, keep showing it
        const cached = readPortalCache(slug);
        if (cached) {
          setProjectData(cached);
          setState('authorized');
          return;
        }
        setState('error');
      }
    };

    const promise = doCheck();
    checkInFlight.current = promise;
    promise.finally(() => { checkInFlight.current = null; });
    return promise;
  }, [slug]);

  useEffect(() => {
    let isCancelled = false;

    const init = async () => {
      try {
        const sessionResult = await Promise.race([
          supabase.auth.getSession(),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000)),
        ]);

        if (isCancelled) return;

        if (sessionResult && 'data' in sessionResult && sessionResult.data.session) {
          await checkAccessAndFetch();
        } else {
          // Timeout or no session — check cache for optimistic display
          const cached = readPortalCache(slug);
          if (cached) {
            setProjectData(cached);
            setState('authorized');
            // Attempt full check in background
            checkAccessAndFetch().catch(() => {});
          } else {
            setState('sign-in');
          }
        }
      } catch {
        if (!isCancelled) {
          const cached = readPortalCache(slug);
          if (cached) {
            setProjectData(cached);
            setState('authorized');
          } else {
            setState('sign-in');
          }
        }
      }
    };
    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (isCancelled) return;
        if (event === 'SIGNED_IN' && session) {
          await checkAccessAndFetch();
        } else if (event === 'SIGNED_OUT') {
          clearPortalCache(slug);
          setState('sign-in');
          setUserEmail(null);
          setProjectData(null);
        } else if (event === 'TOKEN_REFRESHED' && session) {
          // After tab switch, token refreshes — re-verify if stuck in loading
          checkAccessAndFetch();
        }
      }
    );

    // Re-check when tab becomes visible again (handles tab-switch stale state)
    const handleVisibility = () => {
      if (document.visibilityState !== 'visible' || isCancelled) return;
      // Silently re-validate session; checkAccessAndFetch handles cache internally
      checkAccessAndFetch().catch(() => {});
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      isCancelled = true;
      subscription.unsubscribe();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [checkAccessAndFetch, slug]);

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
        email: magicLinkEmail.trim(),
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
    clearPortalCache(slug);
    await supabase.auth.signOut();
    window.location.href = '/client-portal';
  };

  if (!slug) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Project Not Found</h1>
          <p className="text-muted-foreground">No project specified.</p>
        </div>
      </div>
    );
  }

  // Loading state — with safety timeout to prevent infinite spinner
  if (state === 'loading' || state === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Verifying access...</p>
          <p className="text-xs text-muted-foreground mt-2">This may take a moment on the first visit.</p>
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
            <CardTitle className="text-xl">Project Access</CardTitle>
            <CardDescription className="text-base mt-2">
              Sign in to access your project portal.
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
            <p className="text-center text-xs text-muted-foreground">
              Access provided by Peak Valley Aerials
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Denied
  if (state === 'denied') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center pb-2">
            <div className="flex justify-center mb-4">
              <ShieldX className="h-16 w-16 text-destructive" />
            </div>
            <CardTitle className="text-xl">Access Denied</CardTitle>
            <CardDescription className="text-base mt-2">
              {userEmail ? (
                <>Your account (<span className="font-medium text-foreground">{userEmail}</span>) does not have access to this project.</>
              ) : (
                'You do not have access to this project.'
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              If you believe this is an error, please contact Peak Valley Aerials.
            </p>
            <Button onClick={handleSignOut} variant="outline" className="w-full">
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error — show retry (this is a server/network error, NOT an access denial)
  if (state === 'error') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 p-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center pb-2">
            <div className="flex justify-center mb-4">
              <ShieldX className="h-16 w-16 text-yellow-500" />
            </div>
            <CardTitle className="text-xl">Connection Issue</CardTitle>
            <CardDescription className="text-base mt-2">
              We couldn't verify your access right now. This is usually a temporary issue.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button onClick={() => { setState('checking'); checkAccessAndFetch(true); }} className="w-full">
              Try Again
            </Button>
            <Button onClick={() => window.location.reload()} variant="outline" className="w-full">
              Reload Page
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Authorized — render portal content
  const p = projectData;
  const config = (p.config || {}) as Record<string, any>;

  return (
    <div className="min-h-screen bg-background">
      {/* Portal Header with navigation and sign-out */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/client-portal" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <img src={pvaLogo} alt="Peak Valley Aerials" className="h-8 w-auto" />
            <span className="hidden sm:inline">All Projects</span>
          </Link>
          <div className="flex items-center gap-3">
            {userEmail && <span className="text-sm text-muted-foreground hidden sm:block">{userEmail}</span>}
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <PortalHero
        title={p.name}
        projectType={p.project_type}
        description={p.description}
        client={p.client}
        date={p.date}
        location={p.location}
        images={config.heroImages || []}
      />

      {config.summary && (
        <ProjectSummaryPanel
          captureDate={config.summary.captureDate}
          areaCovered={config.summary.areaCovered}
          gsd={config.summary.gsd}
          coordinateSystem={config.summary.coordinateSystem}
          deliverables={config.summary.deliverables}
        />
      )}

      {(config.youtubeVideoId || config.vimeoId || config.videos?.length > 0) && (
        <VideoEmbed
          youtubeId={config.youtubeVideoId}
          vimeoId={config.vimeoId}
          videos={config.videos}
          title="Project Drone Footage"
        />
      )}

      {config.orthomosaic && (
        <Suspense fallback={<div className="py-12"><div className="container mx-auto px-4"><div className="h-[500px] bg-muted/50 rounded-xl animate-pulse" /></div></div>}>
          <OrthomosaicMap
            tileUrl={config.orthomosaic.tileUrl}
            center={[config.orthomosaic.centerLat, config.orthomosaic.centerLng]}
            zoom={config.orthomosaic.zoom}
            maxZoom={config.orthomosaic.maxZoom}
            title="Orthomosaic Viewer"
          />
        </Suspense>
      )}

      {config.lidar?.enabled && (
        <LidarSection
          enabled={config.lidar.enabled}
          comingSoon={config.lidar.comingSoon}
          files={config.lidar.files}
          viewerUrl={config.lidar.viewerUrl}
          description={config.lidar.description}
        />
      )}

      {(config.beforeAfter || config.beforeAfterItems?.length > 0) && (
        <Suspense fallback={<div className="py-12"><div className="container mx-auto px-4"><div className="h-[400px] bg-muted/50 rounded-xl animate-pulse" /></div></div>}>
          <BeforeAfterSlider
            beforeImage={config.beforeAfter?.beforeImage}
            afterImage={config.beforeAfter?.afterImage}
            beforeLabel={config.beforeAfter?.beforeLabel}
            afterLabel={config.beforeAfter?.afterLabel}
            beforeDate={config.beforeAfter?.beforeDate}
            afterDate={config.beforeAfter?.afterDate}
            items={config.beforeAfterItems}
            title="Orthomosaic Comparison"
          />
        </Suspense>
      )}

      {config.virtualTourUrl && (
        <Suspense fallback={<div className="py-12"><div className="container mx-auto px-4"><div className="h-[400px] bg-muted/50 rounded-xl animate-pulse" /></div></div>}>
          <VirtualTourEmbed
            embedUrl={config.virtualTourUrl}
            title="360° Site Walkthrough"
          />
        </Suspense>
      )}

      {(() => {
        const manualGallery = config.gallery || [];
        const uploadedGallery = (config.uploadedImages || []).map((img: any) => ({
          src: img.url,
          caption: img.name,
          category: img.category,
        }));
        const allGallery = [...manualGallery, ...uploadedGallery];
        return allGallery.length > 0 ? (
          <PortalGallery images={allGallery} title="Project Photos" />
        ) : null;
      })()}

      {config.reports?.length > 0 && (
        <ReportsSection
          reports={config.reports}
          title="Reports & Documentation"
        />
      )}

      {config.downloads && (
        <DownloadsSection
          deliverables={config.downloads.deliverables}
          media={config.downloads.media}
          reports={config.downloads.reports}
          title="Project Deliverables"
        />
      )}

      {config.driveLinks && (
        <DriveLinksSection driveLinks={config.driveLinks} />
      )}

      {config.notes && (
        <NotesInstructions
          coordinateSystem={config.notes.coordinateSystem}
          fileInstructions={config.notes.fileInstructions}
          softwareRecommendations={config.notes.softwareRecommendations}
          additionalNotes={config.notes.additionalNotes}
          title="Technical Notes"
        />
      )}

      <ContactSupport
        email={config.contact?.email}
        phone={config.contact?.phone}
        showApprovalButton={config.contact?.showApprovalButton}
        projectTitle={p.name}
        projectId={p.id}
      />

      <PortalFooter />
    </div>
  );
};

export default ClientPortal;
