import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Linkedin, Youtube } from 'lucide-react';
import pvaLogo from '@/assets/pva-logo.png';

const Footer = () => {
  const phone = '(281) 961-6324';
  const email = 'info@peakvalleyaerials.com';
  const address = 'Houston, Texas';
  const hours = 'Mon - Fri: 7AM - 7PM';
  const socialLinks: Record<string, string> = {};

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <img src={pvaLogo} alt="Peak Valley Aerials" className="h-12 w-auto brightness-0 invert" />
              </div>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                Professional drone and aerial photography services since 2018. Your trusted partner for capturing stunning visuals from above in Houston and throughout Texas.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'About Us', path: '/about' },
                  { name: 'Services', path: '/services' },
                  { name: 'Portfolio', path: '/projects' },
                  { name: 'Gallery', path: '/gallery' },
                  { name: 'Blog', path: '/blog' },
                  { name: 'Contact', path: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block text-primary-foreground/80 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Services</h3>
              <div className="space-y-2">
                {[
                  { name: 'Aerial Photography', path: '/services/aerial-photography/' },
                  { name: 'Ground Photography', path: '/services/ground-photography/' },
                  { name: 'Photogrammetry & Mapping', path: '/services/photogrammetry/' },
                  { name: 'GIS Services', path: '/services/gis-services/' },
                  { name: 'AR Overlays', path: '/services/ar-overlays/' },
                  { name: 'LiDAR & Virtual Tours (Coming Soon)', path: '/services/lidar-virtual-tours/' },
                ].map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="block text-primary-foreground/80 hover:text-white transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Service Areas */}
            <div className="space-y-4 lg:hidden xl:block">
              <h3 className="font-semibold text-lg">Service Areas</h3>
              <div className="space-y-2">
                {[
                  { name: 'Houston, TX', path: '/location/drone-photography-houston-tx/' },
                  { name: 'Dallas, TX', path: '/location/drone-photography-dallas-tx/' },
                  { name: 'Austin, TX', path: '/location/drone-photography-austin-tx/' },
                  { name: 'San Antonio, TX', path: '/location/drone-photography-san-antonio-tx/' },
                ].map((loc) => (
                  <Link
                    key={loc.path}
                    to={loc.path}
                    className="block text-primary-foreground/80 hover:text-white transition-colors text-sm"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 mt-1 text-primary-foreground/80" />
                  <div>
                    <div className="font-medium">{phone}</div>
                    <div className="text-sm text-primary-foreground/80">Call us today</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 mt-1 text-primary-foreground/80" />
                  <div>
                    <div className="font-medium">{email}</div>
                    <div className="text-sm text-primary-foreground/80">Email us</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 mt-1 text-primary-foreground/80" />
                  <div>
                    <div className="font-medium">{address}</div>
                    <div className="text-sm text-primary-foreground/80">Serving all of Texas</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 mt-1 text-primary-foreground/80" />
                  <div>
                    <div className="font-medium">{hours}</div>
                    <div className="text-sm text-primary-foreground/80">Business Hours</div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="pt-4 border-t border-primary-foreground/20">
                  <h4 className="font-medium mb-3">Follow Us</h4>
                  <div className="flex space-x-3">
                    <a href={socialLinks.linkedin || "#"} className="p-2 rounded-md bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" aria-label="LinkedIn">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href={socialLinks.youtube || "#"} className="p-2 rounded-md bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors" aria-label="YouTube">
                      <Youtube className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Large Brand Name */}
        <div className="pt-12 md:pt-16 pb-4 -mx-4 lg:-mx-8 xl:-mx-16 overflow-hidden">
          <h2 className="text-[12vw] sm:text-[10vw] md:text-[8.5vw] lg:text-[7.5vw] font-black tracking-tighter text-white text-center leading-[0.85] whitespace-nowrap">
            PEAK VALLEY AERIALS
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-primary-foreground/80">
              © {new Date().getFullYear()} Peak Valley Aerials. All rights reserved.
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/privacy-policy" className="text-sm text-primary-foreground/80 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-sm text-primary-foreground/80 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span className="text-sm text-primary-foreground/80">
                FAA Part 107 Certified • Fully Insured
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
