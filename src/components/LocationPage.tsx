import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Camera, Map, Eye, Compass, ArrowRight, CheckCircle, Building2, Plane, Award, Clock, Users, Shield, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import TestimonialSection from '@/components/TestimonialSection';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface LocationImage {
  src: string;
  alt: string;
}

interface LocationPageProps {
  city: string;
  region: string;
  description: string;
  highlights: string[];
  heroImage: string;
  galleryImages: LocationImage[];
  neighborhoodsServed?: string[];
  cityDescription?: string;
}

const LocationPage = ({ city, region, description, highlights, heroImage, galleryImages, neighborhoodsServed, cityDescription }: LocationPageProps) => {
  const services = [
    { name: 'Aerial Photography & Videography', path: '/services/aerial-photography/', icon: Camera, description: `Professional 4K drone photography and video for ${city} construction, real estate, and commercial projects.` },
    { name: 'Photogrammetry & 2D/3D Mapping', path: '/services/photogrammetry/', icon: Map, description: `Create accurate orthomosaic maps and 3D models from aerial imagery for ${city} surveys and site analysis.` },
    { name: 'GIS Services', path: '/services/gis-services/', icon: Compass, description: `Geographic Information System integration for spatial analysis and data visualization in the ${region}.` },
    { name: 'AR Overlays', path: '/services/ar-overlays/', icon: Eye, description: `Trimble SiteVision and Pix4Dcatch AR technology to visualize models on ${city} project sites.` },
    { name: 'Ground Photography', path: '/services/ground-photography/', icon: Camera, description: `Professional ground-level documentation to complement aerial shots for complete ${city} project coverage.` },
    { name: '360° Virtual Tours', path: '/services/lidar-virtual-tours/', icon: Eye, description: `Immersive 360° photography and virtual tour experiences for remote site access of ${city} projects.` },
  ];

  const faqs = [
    { question: `How much does drone photography cost in ${city}?`, answer: `Drone photography pricing in ${city} varies based on project scope. Standard aerial photography starts at competitive market rates, with photogrammetry and mapping projects priced based on acreage and deliverables. Contact us for a free custom quote for your ${city} project.` },
    { question: `Do you need permits to fly drones in ${city}?`, answer: `Yes, commercial drone operations in ${city} require FAA Part 107 certification, which all Peak Valley Aerials pilots maintain. We also handle any required airspace authorizations (LAANC) for controlled airspace areas in the ${region} and carry full liability insurance.` },
    { question: `How quickly can you schedule a drone flight in ${city}?`, answer: `We typically can schedule flights within 24-48 hours for ${city} area projects. Rush services are available for time-sensitive construction documentation or real estate shoots. Weather conditions may affect scheduling.` },
    { question: `What areas do you cover around ${city}?`, answer: `We cover all of ${city} and the greater ${region}, including surrounding suburbs and communities. We regularly serve clients throughout Texas with primary operations in Houston, Dallas, Austin, and San Antonio.` },
    { question: `What industries do you serve in ${city}?`, answer: `In ${city}, we serve construction companies, real estate developers, architects, engineers, infrastructure projects, roofing companies, property managers, and more. Our services are tailored to each industry's specific documentation and marketing needs.` },
  ];

  return (
    <Layout>
      {/* Mobile Hero */}
      <section className="md:hidden">
        <div className="bg-background px-4 pt-20 pb-4 flex flex-col items-center text-center space-y-4">
          <Badge className="bg-primary/90 text-primary-foreground border-primary">
            <MapPin className="w-3.5 h-3.5 mr-1" />{region}
          </Badge>
          <h1 className="text-3xl font-bold text-foreground leading-tight">
            Professional Drone Photography in {city}, Texas
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
        <div className="px-4 pb-4">
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
            <img src={heroImage} alt={`Drone photography services in ${city}, Texas`} className="w-full h-full object-cover" loading="eager" />
          </div>
        </div>
        <div className="bg-background px-4 pb-8 flex flex-col items-center space-y-4">
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full" asChild>
              <a href="tel:2819616324"><Phone className="mr-2 w-5 h-5" /> (281) 961-6324</a>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-muted-foreground text-sm">
            <div className="flex items-center gap-2"><Award className="w-4 h-4 text-primary" /><span>FAA Certified</span></div>
            <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /><span>Fully Insured</span></div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /><span>24-48hr Turnaround</span></div>
          </div>
        </div>
      </section>

      {/* Desktop Hero */}
      <section className="relative min-h-[65vh] hidden md:flex items-center overflow-hidden">
        <img
          src={heroImage}
          alt={`Drone photography services in ${city}, Texas`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl 4xl:max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-primary/90 text-white border-primary">
                <MapPin className="w-3.5 h-3.5 mr-1" />{region}
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Professional Drone Photography in {city}, Texas
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20" asChild>
                <a href="tel:2819616324">
                  <Phone className="mr-2 w-5 h-5" /> (281) 961-6324
                </a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 mt-8 text-white/80">
              <div className="flex items-center gap-2"><Award className="w-5 h-5 text-primary" /><span>FAA Certified</span></div>
              <div className="flex items-center gap-2"><Shield className="w-5 h-5 text-primary" /><span>Fully Insured</span></div>
              <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /><span>24-48hr Turnaround</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Strip */}
      {galleryImages.length > 0 && (
        <section className="py-4 bg-background overflow-hidden">
          <div className="flex gap-3 overflow-x-auto pb-2 px-4 scrollbar-hide">
            {galleryImages.map((img, index) => (
              <div key={index} className="flex-shrink-0 w-64 md:w-80 h-48 md:h-56 rounded-xl overflow-hidden shadow-md">
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Local Expertise Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">Local Expertise</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Your Trusted Drone Photography Partner in {city}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {cityDescription || `Peak Valley Aerials provides professional drone photography, photogrammetry, and mapping services to businesses throughout ${city} and the ${region}. Our FAA-certified pilots deliver stunning aerial visuals and precise mapping data for construction, real estate, and infrastructure projects.`}
              </p>
              <ul className="space-y-4 mb-8">
                {highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild>
                <Link to="/projects">View Our Portfolio <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {galleryImages.slice(0, 4).map((img, i) => (
                <div key={i} className={`rounded-xl overflow-hidden shadow-lg ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square'}`}>
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Our Services</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Drone Photography Services in {city}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Full-service drone photography and mapping capabilities for the {city} market.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Link key={index} to={service.path}>
                <Card className="hover:shadow-lg transition-all hover:-translate-y-1 group h-full bg-background border-border/50">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {service.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                    <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-foreground/80">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">6+</div>
              <div className="text-primary-foreground/80">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-foreground/80">Cities Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-primary-foreground/80">FAA Compliant</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Why Peak Valley</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Why {city} Businesses Choose Peak Valley Aerials
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">FAA Part 107 Certified</h3>
              <p className="text-muted-foreground text-sm">All pilots are fully licensed and insured for commercial drone operations.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Local {city} Service</h3>
              <p className="text-muted-foreground text-sm">Fast response times and flexible scheduling for {city} area clients.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Fast Turnaround</h3>
              <p className="text-muted-foreground text-sm">24-48 hour delivery for standard projects. Rush options available.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Industry Expertise</h3>
              <p className="text-muted-foreground text-sm">Specialized in construction, engineering, architecture, and real estate documentation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhoods / Areas Served */}
      {neighborhoodsServed && neighborhoodsServed.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <Badge className="mb-4">Service Area</Badge>
              <h2 className="text-3xl font-bold text-foreground mb-4">Areas We Serve in {city}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">We provide drone photography services across the {region} and surrounding communities.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
              {neighborhoodsServed.map((area, i) => (
                <div key={i} className="flex items-center gap-2 bg-background rounded-lg px-4 py-3 border border-border/50">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <TestimonialSection />

      {/* FAQ Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <Badge className="mb-4">FAQs</Badge>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Drone Photography Questions for {city}
              </h2>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="bg-muted/30 border border-border/50 rounded-lg px-6">
                  <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Other Locations */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4">Other Texas Locations We Serve</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'Houston', path: '/location/drone-photography-houston-tx/' },
              { name: 'Dallas', path: '/location/drone-photography-dallas-tx/' },
              { name: 'Austin', path: '/location/drone-photography-austin-tx/' },
              { name: 'San Antonio', path: '/location/drone-photography-san-antonio-tx/' },
            ].filter(loc => loc.name !== city).map((loc, i) => (
              <Button key={i} variant="outline" size="lg" asChild>
                <Link to={loc.path}>
                  <MapPin className="w-4 h-4 mr-2" />{loc.name}, TX <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready for Aerial Photography in {city}?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contact Peak Valley Aerials today for a free consultation on your drone photography or mapping project in {city}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
              <Link to="/contact">Request a Free Quote <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20" asChild>
              <a href="tel:2819616324">
                <Phone className="mr-2 w-5 h-5" /> Call (281) 961-6324
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LocationPage;
