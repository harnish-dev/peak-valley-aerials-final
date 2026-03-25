import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import pvaLogo from '@/assets/pva-logo.png';

const handleLogoClick = (e: React.MouseEvent, location: { pathname: string }, navigate: ReturnType<typeof useNavigate>) => {
  if (location.pathname === '/') {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // On other pages, the Link to="/" handles navigation naturally
};

interface NavigationProps {
  transparent?: boolean;
}

const Navigation = ({ transparent = false }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleGetQuote = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    const formEl = document.getElementById('quote-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      navigate('/contact');
    }
  }, [navigate]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Portfolio', path: '/projects' },
    
    { name: 'Contact', path: '/contact' },
  ];

  // Services for Peak Valley Aerials
  const serviceItems = [
    { name: 'Aerial Photography & Videography', path: '/services/aerial-photography/' },
    { name: 'Ground Photography & Videography', path: '/services/ground-photography/' },
    { name: 'Photogrammetry & 2D/3D Mapping', path: '/services/photogrammetry/' },
    { name: 'GIS Services', path: '/services/gis-services/' },
    { name: 'Augmented Reality Overlays', path: '/services/ar-overlays/' },
    { name: 'LiDAR & Virtual Walkthroughs (Coming Soon)', path: '/services/lidar-virtual-tours/' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Determine if we should show transparent styling
  const showTransparent = transparent && !scrolled;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 lg:px-8 pt-4">
      <div 
        className={`max-w-7xl 3xl:max-w-[1800px] 4xl:max-w-[2200px] 5xl:max-w-[2800px] mx-auto rounded-full transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg' 
            : transparent 
              ? 'bg-transparent' 
              : 'bg-white/90 backdrop-blur-sm shadow-md'
        }`}
      >
        <div className="flex items-center justify-between h-14 lg:h-16 3xl:h-20 px-4 lg:px-8 3xl:px-12">
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={(e) => handleLogoClick(e, location, navigate)}>
            <img src={pvaLogo} alt="Peak Valley Aerials" className="h-10 lg:h-12 3xl:h-14 4xl:h-16 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                isActive('/') 
                  ? showTransparent ? 'text-white bg-white/20' : 'text-primary bg-primary/10' 
                  : showTransparent ? 'text-white hover:text-white/80' : 'text-foreground hover:text-primary'
              }`}
            >
              Home
            </Link>
            
            <Link
              to="/about"
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                isActive('/about') 
                  ? showTransparent ? 'text-white bg-white/20' : 'text-primary bg-primary/10' 
                  : showTransparent ? 'text-white hover:text-white/80' : 'text-foreground hover:text-primary'
              }`}
            >
              About Us
            </Link>
            
            {/* Services Dropdown */}
            <div className="relative group">
              <div className="flex items-center">
                <Link
                  to="/services"
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors flex items-center gap-1 ${
                    location.pathname.startsWith('/services') 
                      ? showTransparent ? 'text-white bg-white/20' : 'text-primary bg-primary/10' 
                      : showTransparent ? 'text-white hover:text-white/80' : 'text-foreground hover:text-primary'
                  }`}
                >
                  Services
                  <ChevronDown className="w-3 h-3" />
                </Link>
              </div>
              
              {/* Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[400px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-out">
                <div className="bg-white rounded-2xl shadow-xl border border-border p-4">
                  <div className="grid grid-cols-1 gap-1">
                    {serviceItems.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-muted hover:text-primary transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <Link
              to="/projects"
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                isActive('/projects')
                  ? showTransparent ? 'text-white bg-white/20' : 'text-primary bg-primary/10'
                  : showTransparent ? 'text-white hover:text-white/80' : 'text-foreground hover:text-primary'
              }`}
            >
              Portfolio
            </Link>

            <Link
              to="/gallery"
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                isActive('/gallery')
                  ? showTransparent ? 'text-white bg-white/20' : 'text-primary bg-primary/10'
                  : showTransparent ? 'text-white hover:text-white/80' : 'text-foreground hover:text-primary'
              }`}
            >
              Gallery
            </Link>

            <Link
              to="/contact"
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                isActive('/contact') 
                  ? showTransparent ? 'text-white bg-white/20' : 'text-primary bg-primary/10' 
                  : showTransparent ? 'text-white hover:text-white/80' : 'text-foreground hover:text-primary'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* CTA Buttons & Mobile Menu */}
          <div className="flex items-center space-x-2">
            <Button 
              variant="ghost"
              size="sm"
              className={`hidden md:inline-flex rounded-full font-medium px-4 ${
                showTransparent 
                  ? 'text-white hover:bg-white/20' 
                  : 'text-foreground hover:bg-muted'
              }`}
              asChild
            >
              <Link to="/client-portal" className="flex items-center gap-2">
                <LogIn className="w-4 h-4" />
                Client Portal
              </Link>
            </Button>
            <Button
              className={`hidden sm:inline-flex rounded-full font-semibold px-8 py-2.5 text-base ${
                showTransparent
                  ? 'bg-white text-primary hover:bg-white/90'
                  : 'bg-primary hover:bg-primary/90 text-primary-foreground'
              }`}
              onClick={handleGetQuote}
            >
              Get Quote
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-full transition-colors ${
                showTransparent ? 'text-white hover:bg-white/20' : 'hover:bg-muted'
              }`}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden mt-2 mx-auto max-w-7xl 3xl:max-w-[1800px] bg-white rounded-2xl shadow-lg border border-border overflow-hidden animate-fade-in">
          <div className="p-4 space-y-1">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                isActive('/') ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
              }`}
            >
              Home
            </Link>
            
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                isActive('/about') ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
              }`}
            >
              About Us
            </Link>
            
            {/* Mobile Services Menu */}
            <div className="px-4 py-3">
              <Link
                to="/services"
                onClick={() => setIsOpen(false)}
                className={`block font-medium transition-colors ${
                  location.pathname.startsWith('/services') ? 'text-primary' : 'text-foreground'
                }`}
              >
                Services
              </Link>
              <div className="ml-4 space-y-1 mt-3 border-l-2 border-border pl-4">
                {serviceItems.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
            
            <Link
              to="/projects"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                isActive('/projects') ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
              }`}
            >
              Portfolio
            </Link>

            <Link
              to="/gallery"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                isActive('/gallery') ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
              }`}
            >
              Gallery
            </Link>

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                isActive('/contact') ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
              }`}
            >
              Contact
            </Link>
            
            <Link
              to="/client-portal"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-primary hover:bg-muted transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Client Portal
            </Link>
            
            <div className="pt-3">
              <Button className="w-full rounded-full text-base font-semibold py-3" onClick={handleGetQuote}>
                Get Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
