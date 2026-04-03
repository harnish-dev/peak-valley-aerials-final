import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Outlet } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { lazy, Suspense, useEffect, useCallback, Component, ReactNode } from "react";
import { AdminAuthProvider } from "./contexts/AdminAuthContext";

// Only eagerly load the homepage
import Index from "./pages/Index";

// Lazy load all other pages
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Gallery = lazy(() => import("./pages/Gallery"));
const ClientPortal = lazy(() => import("./pages/ClientPortal"));
const ClientPortalLogin = lazy(() => import("./pages/ClientPortalLogin"));
const ClientDocumentation = lazy(() => import("./pages/ClientDocumentation"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const AerialPhotography = lazy(() => import("./pages/services/AerialPhotography"));
const GroundPhotography = lazy(() => import("./pages/services/GroundPhotography"));
const Photogrammetry = lazy(() => import("./pages/services/Photogrammetry"));
const GISServices = lazy(() => import("./pages/services/GISServices"));
const AROverlays = lazy(() => import("./pages/services/AROverlays"));
const LidarVirtualTours = lazy(() => import("./pages/services/LidarVirtualTours"));
const HoustonTX = lazy(() => import("./pages/locations/HoustonTX"));
const DallasTX = lazy(() => import("./pages/locations/DallasTX"));
const AustinTX = lazy(() => import("./pages/locations/AustinTX"));
const SanAntonioTX = lazy(() => import("./pages/locations/SanAntonioTX"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminProtectedRoute = lazy(() => import("./components/AdminProtectedRoute"));


// Preload map: route path -> import function
const routeImports: Record<string, () => Promise<unknown>> = {
  '/about': () => import("./pages/About"),
  '/services': () => import("./pages/Services"),
  '/projects': () => import("./pages/Projects"),
  '/contact': () => import("./pages/Contact"),
  '/services/aerial-photography/': () => import("./pages/services/AerialPhotography"),
  '/services/ground-photography/': () => import("./pages/services/GroundPhotography"),
  '/services/photogrammetry/': () => import("./pages/services/Photogrammetry"),
  '/services/gis-services/': () => import("./pages/services/GISServices"),
  '/services/ar-overlays/': () => import("./pages/services/AROverlays"),
  '/services/lidar-virtual-tours/': () => import("./pages/services/LidarVirtualTours"),
  '/gallery': () => import("./pages/Gallery"),
  '/blog': () => import("./pages/Blog"),
  '/location/drone-photography-houston-tx/': () => import("./pages/locations/HoustonTX"),
  '/location/drone-photography-dallas-tx/': () => import("./pages/locations/DallasTX"),
  '/location/drone-photography-austin-tx/': () => import("./pages/locations/AustinTX"),
  '/location/drone-photography-san-antonio-tx/': () => import("./pages/locations/SanAntonioTX"),
};

// Preload commonly navigated pages after homepage loads
const PrefetchRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/') {
      // After homepage renders, prefetch top nav destinations
      const timer = setTimeout(() => {
        const priorityRoutes = ['/about', '/services', '/projects', '/contact'];
        priorityRoutes.forEach(route => {
          routeImports[route]?.();
        });
      }, 2000); // Wait 2s after homepage load
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  return null;
};

// Global link hover preloader
if (typeof window !== 'undefined') {
  let preloaded = new Set<string>();
  document.addEventListener('pointerover', (e) => {
    const link = (e.target as HTMLElement).closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || preloaded.has(href)) return;
    const importFn = routeImports[href];
    if (importFn) {
      preloaded.add(href);
      importFn();
    }
  }, { passive: true });
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 2 * 60 * 1000, // 2 minutes
      gcTime: 5 * 60 * 1000, // 5 minutes (formerly cacheTime)
      refetchOnWindowFocus: false, // avoid refetch storms on tab switch
    },
    mutations: {
      retry: 0,
    },
  },
});

const AdminAuthLayout = () => (
  <AdminAuthProvider>
    <Outlet />
  </AdminAuthProvider>
);

const PageFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

class LazyErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    const reloaded = sessionStorage.getItem('chunk-reload');
    if (!reloaded) {
      sessionStorage.setItem('chunk-reload', '1');
      window.location.reload();
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground">Something went wrong loading this page.</p>
          <button onClick={() => window.location.reload()} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <PrefetchRoutes />
        <LazyErrorBoundary>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Client Portal Pages */}
            <Route path="/client-portal" element={<ClientPortalLogin />} />
            <Route path="/client/:projectSlug" element={<ClientPortal />} />
            <Route path="/client-docs" element={<ClientDocumentation />} />
            
            {/* Admin Pages - single shared provider via layout route */}
            <Route element={<AdminAuthLayout />}>
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={
                <AdminProtectedRoute>
                  <AdminDashboard />
                </AdminProtectedRoute>
              } />
            </Route>
            
            {/* Service Pages */}
            <Route path="/services/aerial-photography/" element={<AerialPhotography />} />
            <Route path="/services/ground-photography/" element={<GroundPhotography />} />
            <Route path="/services/photogrammetry/" element={<Photogrammetry />} />
            <Route path="/services/gis-services/" element={<GISServices />} />
            <Route path="/services/ar-overlays/" element={<AROverlays />} />
            <Route path="/services/lidar-virtual-tours/" element={<LidarVirtualTours />} />
            
            {/* Location Pages */}
            <Route path="/location/drone-photography-houston-tx/" element={<HoustonTX />} />
            <Route path="/location/drone-photography-dallas-tx/" element={<DallasTX />} />
            <Route path="/location/drone-photography-austin-tx/" element={<AustinTX />} />
            <Route path="/location/drone-photography-san-antonio-tx/" element={<SanAntonioTX />} />



            {/* Legal Pages */}
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        </LazyErrorBoundary>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
