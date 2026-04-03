import PageMeta from '@/components/PageMeta';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { ArrowRight, CheckCircle, Award, Users, Phone, Camera, Video, Map, Layers, Compass, Eye, ClipboardCheck, FileCheck, Plane, Rocket, Handshake, MapPin, Clock, Cog, Scale, Shield } from 'lucide-react';
import CTACarousel from '@/components/CTACarousel';
import { usePageContent } from '@/hooks/usePageContent';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Layout from '@/components/Layout';
import TestimonialSection from '@/components/TestimonialSection';
import HeroMarquee from '@/components/HeroMarquee';
import MobileHeroCarousel from '@/components/MobileHeroCarousel';
import ProjectGallery from '@/components/ProjectGallery';
import WhyPVASection from '@/components/WhyPVASection';
import ClientLogosMarquee from '@/components/ClientLogosMarquee';
import WorkShowcase from '@/components/WorkShowcase';
import StatsBar from '@/components/StatsBar';
import serviceAerial from '@/assets/service-aerial.jpg';
import serviceGround from '@/assets/service-ground.jpg';
import servicePhotogrammetry from '@/assets/service-photogrammetry.jpg';
import serviceGis from '@/assets/service-gis.jpg';
import processFlightPlanning from '@/assets/process-flight-planning.jpg';
import processDataCapture from '@/assets/process-data-capture.jpg';
import processProcessing from '@/assets/process-processing.jpg';
import processDelivery from '@/assets/process-delivery.jpg';
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import heroBg from '@/assets/hero-drone-bg.jpg';
import processConsultation from '@/assets/process-consultation.jpg';
import benefitConstruction from '@/assets/benefit-construction-progress.jpg';
import benefitRealestate from '@/assets/benefit-realestate-marketing.jpg';
import benefitSafety from '@/assets/benefit-safety.jpg';
import benefitSiteSurveys from '@/assets/benefit-site-surveys.jpg';
import controllerCloseup from '@/assets/controller-closeup.jpg';
import indoorDroneInspection from '@/assets/indoor-drone-inspection.jpg';
import commercialWorkspace from '@/assets/commercial-workspace.jpg';
import constructionLivingston from '@/assets/construction-livingston.jpg';
import retailInterior from '@/assets/retail-interior.jpg';
import galleriahighrise from '@/assets/galleria-highrise.jpg';
import austinSkyline from '@/assets/austin-skyline-aerial.jpg';
import heightsSkyline from '@/assets/heights-skyline.jpg';
import townhomeComplex from '@/assets/townhome-complex.jpg';
import gisDrivetimeMap from '@/assets/gis-drivetime-map.jpg';
import craneCloseup from '@/assets/crane-closeup.jpg';
import orthomosaicOverlay from '@/assets/orthomosaic-overlay.png';
import faqVertical from '@/assets/faq-vertical.jpg';
import projectPlaceholder from '@/assets/project-placeholder.jpg';

const Index = () => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [liveBlogPosts, setLiveBlogPosts] = useState<any[]>([]);
  const sanityFaqs: any[] | undefined = undefined;
  const { data: pageData } = usePageContent('home');

  useEffect(() => {
    const img = new Image();
    img.src = heroBg;
    img.onload = () => setHeroLoaded(true);
    if (img.complete) setHeroLoaded(true);
  }, []);

  const fallbackFaqs = [
    { _id: "f1", question: "What drone photography services does Peak Valley Aerials offer?", answer: "We offer comprehensive aerial services including drone photography and videography, ground-level photography, photogrammetry and 2D/3D mapping, GIS services, augmented reality overlays using Trimble SiteVision, and LiDAR scanning with virtual walkthroughs." },
    { _id: "f2", question: "Are you FAA certified for commercial drone operations?", answer: "Yes. All our pilots are FAA Part 107 certified for commercial drone operations. We maintain full insurance coverage and follow all federal and local regulations." },
    { _id: "f3", question: "What industries do you serve?", answer: "We serve construction companies, real estate developers, architects, engineers, infrastructure projects, agriculture, energy, and more. Our services are tailored to each industry's specific needs." },
    { _id: "f4", question: "What is photogrammetry and how can it help my project?", answer: "Photogrammetry uses overlapping aerial images to create accurate 2D orthomosaic maps and 3D models. It's invaluable for site surveys, progress monitoring, volumetric measurements, and as-built documentation." },
    { _id: "f5", question: "Do you offer LiDAR scanning services?", answer: "Yes. We provide LiDAR scanning for highly accurate terrain mapping, vegetation analysis, and detailed 3D point clouds that can be used in CAD and BIM workflows." },
    { _id: "f6", question: "How quickly can you deliver project files?", answer: "Standard turnaround is 24-48 hours for photography and video. Photogrammetry and LiDAR processing typically takes 3-5 business days depending on project size." },
    { _id: "f7", question: "What areas do you serve?", answer: "We are based in Houston and serve all of Texas, with frequent projects in Dallas, Austin, San Antonio, and surrounding areas." },
    { _id: "f8", question: "What is Trimble SiteVision AR overlay?", answer: "Trimble SiteVision and Pix4Dcatch allow you to visualize underground utilities, proposed designs, and BIM models overlaid on the real-world job site using augmented reality technology. Data captured with Pix4Dcatch can be showcased via Pix4Dcloud." }
  ];

  const faqs = sanityFaqs && sanityFaqs.length > 0 ? sanityFaqs : fallbackFaqs;

  useEffect(() => {
    supabase
      .from('blog_posts')
      .select('title, slug, excerpt, cover_image, category, published_at, reading_time_minutes, content, featured')
      .eq('published', true)
      .order('featured', { ascending: false })
      .order('published_at', { ascending: false })
      .limit(3)
      .then(({ data }) => {
        if (data && data.length > 0) setLiveBlogPosts(data);
      });
  }, []);
  useEffect(() => {
    if (!faqs || faqs.length === 0) return;
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((f) => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": { "@type": "Answer", "text": f.answer },
      })),
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(faqSchema);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, [faqs]);

  const services = [
    { title: "Aerial Photography & Videography", description: "Stunning 4K drone footage and high-resolution photography for construction, real estate, events, and marketing.", icon: Camera, image: serviceAerial, link: "/services/aerial-photography/" },
    { title: "Ground Photography & Videography", description: "Professional ground-level documentation to complement aerial shots for complete project coverage.", icon: Video, image: serviceGround, link: "/services/ground-photography/" },
    { title: "Photogrammetry & 2D/3D Mapping", description: "Create accurate orthomosaic maps and detailed 3D models from aerial imagery for surveys and analysis.", icon: Map, image: servicePhotogrammetry, link: "/services/photogrammetry/" },
    { title: "GIS Services", description: "Geographic Information System integration for spatial analysis, mapping, and data visualization.", icon: Layers, image: serviceGis, link: "/services/gis-services/" },
    { title: "360° Imagery & Virtual Tours (Coming Soon)", description: "Immersive 360° photography and virtual tour experiences for remote site access and client presentations.", icon: Eye, image: controllerCloseup, link: "/services/lidar-virtual-tours/" },
    { title: "Augmented Reality Overlays", description: "Trimble SiteVision and Pix4Dcatch AR technology to visualize underground utilities and BIM models on-site.", icon: Compass, image: orthomosaicOverlay, link: "/services/ar-overlays/" },
  ];

  const processSteps = [
    { step: 1, title: "Consultation", description: "We discuss your project goals, deliverables, timeline, and any special requirements.", icon: ClipboardCheck, image: processConsultation },
    { step: 2, title: "Flight Planning", description: "Our team plans the optimal flight paths, equipment, and capture strategy for your project.", icon: FileCheck, image: processFlightPlanning },
    { step: 3, title: "Data Capture", description: "FAA-certified pilots capture high-quality aerial and ground imagery with professional equipment.", icon: Plane, image: processDataCapture },
    { step: 4, title: "Processing", description: "We process and edit all footage, creating maps, models, and deliverables to your specifications.", icon: Rocket, image: processProcessing },
    { step: 5, title: "Delivery", description: "Receive your final deliverables with ongoing support and revision options as needed.", icon: Handshake, image: processDelivery }
  ];

  const whyChooseUs = [
    { title: "FAA Part 107 Certified", description: "All pilots are fully licensed and insured for commercial drone operations.", icon: Award },
    { title: "Certificate in GIS", description: "Professional GIS credential for accurate spatial analysis and mapping.", icon: Layers },
    { title: "Fast Turnaround", description: "24-48 hour delivery for standard projects. Rush options available.", icon: Clock },
    { title: "Industry Expertise", description: "Specialized in construction, engineering, architecture, and real estate documentation.", icon: Users }
  ];

  const benefits = [
    { title: "Construction Progress Documentation", description: "Track your project from groundbreaking to completion with regular aerial updates.", icon: Scale, image: benefitConstruction },
    { title: "Real Estate Marketing", description: "Showcase properties with stunning aerial photography that captures the full scope.", icon: Camera, image: benefitRealestate },
    { title: "Accurate Site Surveys", description: "Photogrammetry and LiDAR deliver survey-grade accuracy for planning and analysis.", icon: Map, image: benefitSiteSurveys },
    { title: "Safety & Efficiency", description: "Drone inspections reduce the need for scaffolding, lifts, and personnel in hazardous areas.", icon: Shield, image: benefitSafety }
  ];

  const serviceAreas = [
    { name: "Houston, TX", link: "/location/drone-photography-houston-tx/", image: galleriahighrise },
    { name: "Dallas, TX", link: "/location/drone-photography-dallas-tx/", image: constructionLivingston },
    { name: "Austin, TX", link: "/location/drone-photography-austin-tx/", image: austinSkyline },
    { name: "San Antonio, TX", link: "/location/drone-photography-san-antonio-tx/", image: townhomeComplex }
  ];




  return (
    <Layout>
      <PageMeta title="Peak Valley Aerials - Professional Drone & Aerial Photography in Houston, Texas" description="Premier drone and aerial photography services in Houston, Texas. Construction documentation, real estate, photogrammetry, LiDAR scanning. FAA Part 107 certified." />
      {/* Hero Section - Mobile: Stacked | Desktop: Full Background */}
      <section className="relative">
        {/* Mobile: Text only, centered */}
        <div className="md:hidden bg-background px-4 py-12 pt-24 flex flex-col items-center text-center space-y-6">
          <Badge className="bg-primary text-primary-foreground border-primary px-4 py-2">
            FAA Part 107 Certified • Certificate in GIS • Fully Insured
          </Badge>
          <h1 className="text-3xl font-bold text-foreground leading-tight">
            Professional <span className="text-primary">Drone & Aerial Photography</span> in Houston, Texas
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Empowering construction, engineering, and real estate teams with aerial data for smarter decisions.
          </p>
          {/* Mobile carousel between description and CTA */}
          <MobileHeroCarousel />
          <div className="flex flex-col gap-3 pt-2 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full" asChild>
              <Link to="/projects">View Our Portfolio</Link>
            </Button>
          </div>
          <div className="text-center pt-2">
            <div className="font-semibold text-foreground text-sm">500+ Projects Completed</div>
            <div className="text-xs text-muted-foreground">Across Texas</div>
          </div>
        </div>

        {/* Desktop: Full-screen background with overlaid content */}
        <div className={`hidden md:flex relative min-h-screen items-center bg-[hsl(var(--primary-dark))] transition-opacity duration-500 ${heroLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <img 
            src={heroBg} 
            alt="Drone aerial photography" 
            className="absolute inset-0 w-full h-full object-cover object-center z-0"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
          <div className="relative z-20 container mx-auto px-4 pt-24 pb-16">
            <div className="max-w-2xl 3xl:max-w-3xl 4xl:max-w-4xl space-y-8">
              <Badge className="bg-primary text-white border-primary px-4 py-2">
                FAA Part 107 Certified • Certificate in GIS • Fully Insured
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Professional <span className="text-primary">Drone & Aerial Photography</span> in Houston, Texas
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                Empowering construction, engineering, and real estate teams with aerial data for smarter decisions.
              </p>
              <div className="flex flex-row gap-4 pt-4">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                  <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90" asChild>
                  <Link to="/projects">View Our Portfolio</Link>
                </Button>
              </div>
              <div className="pt-4">
                <div className="font-semibold text-white">500+ Projects Completed</div>
                <div className="text-sm text-white/70">Across Texas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Marquee - Desktop only */}
      <section className="py-8 bg-muted/30 hidden md:block">
        <div className="container mx-auto px-4">
          <HeroMarquee />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{pageData?.sections?.services_heading || 'Complete Drone & Aerial Photography Services'}</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">{pageData?.sections?.services_subtitle || 'From stunning aerial photography to precise ground LiDAR scanning, Peak Valley Aerials delivers comprehensive solutions for all your visual documentation needs.'}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link key={index} to={service.link}>
                <Card className="group h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-border hover:border-primary/50">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={service.image} alt={service.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <service.icon className="absolute bottom-4 left-4 h-8 w-8 text-white" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12"><Button variant="outline" size="lg" asChild><Link to="/services">View All Services <ArrowRight className="ml-2 h-5 w-5" /></Link></Button></div>
        </div>
      </section>

      {/* Client Logos Marquee - Trust Badges */}
      <ClientLogosMarquee />

      {/* Work Showcase */}
      <WorkShowcase />

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">How We Work</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{pageData?.sections?.process_heading || 'Our Drone Photography Process'}</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">{pageData?.sections?.process_subtitle || 'At Peak Valley Aerials, we follow a structured approach to every project. From initial consultation to final delivery, we ensure quality at every step.'}</p>
          </div>
          
          {/* First row - 3 cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {processSteps.slice(0, 3).map((step, index) => (
              <div key={index} className="relative bg-muted/50 rounded-2xl p-6 overflow-hidden group hover:shadow-lg transition-all duration-300">
                <span className="absolute top-2 right-4 text-[120px] font-bold text-muted-foreground/10 leading-none pointer-events-none select-none">
                  {String(step.step).padStart(2, '0')}
                </span>
                <div className="relative z-10 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="relative z-10 text-sm font-medium text-primary mb-2 block">Step {String(step.step).padStart(2, '0')}</span>
                <h3 className="relative z-10 text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="relative z-10 text-muted-foreground text-sm leading-relaxed mb-4">{step.description}</p>
                <div className="relative z-10 w-full aspect-[4/3] rounded-xl overflow-hidden">
                  <img src={step.image} alt={step.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            ))}
          </div>
          
          {/* Second row - 2 cards centered */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl 3xl:max-w-5xl 4xl:max-w-6xl mx-auto">
            {processSteps.slice(3, 5).map((step, index) => (
              <div key={index} className="relative bg-muted/50 rounded-2xl p-6 overflow-hidden group hover:shadow-lg transition-all duration-300">
                <span className="absolute top-2 right-4 text-[120px] font-bold text-muted-foreground/10 leading-none pointer-events-none select-none">
                  {String(step.step).padStart(2, '0')}
                </span>
                <div className="relative z-10 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="relative z-10 text-sm font-medium text-primary mb-2 block">Step {String(step.step).padStart(2, '0')}</span>
                <h3 className="relative z-10 text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="relative z-10 text-muted-foreground text-sm leading-relaxed mb-4">{step.description}</p>
                <div className="relative z-10 w-full aspect-[4/3] rounded-xl overflow-hidden">
                  <img src={step.image} alt={step.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <WhyPVASection whyChooseUs={whyChooseUs} />

      {/* Stats Bar */}
      <StatsBar />

      {/* Projects Section - Edge to Edge */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center mb-16">
          <Badge className="mb-4">Our Portfolio</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Featured Projects & Case Studies</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">Our portfolio showcases a diverse range of aerial photography and mapping projects across Texas.</p>
        </div>
        <ProjectGallery />
        <div className="container mx-auto px-4 text-center mt-12"><Button size="lg" asChild><Link to="/projects">View All Projects <ArrowRight className="ml-2 h-5 w-5" /></Link></Button></div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">The Peak Valley Advantage</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{pageData?.sections?.benefits_heading || 'Benefits of Professional Drone Photography'}</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">{pageData?.sections?.benefits_subtitle || 'Discover how aerial photography and drone services can transform your project documentation and marketing.'}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border-border group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={benefit.image} alt={benefit.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-primary flex items-center justify-center"><benefit.icon className="h-6 w-6 text-primary-foreground" /></div>
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-base font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />


      {/* Blog Section - only show if live posts exist */}
      {liveBlogPosts.length > 0 && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="mb-4">Insights & Expertise</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">From Our Blog</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Expert insights, drone photography tips, and industry knowledge from our team of professionals.</p>
            </div>
            <div className={`grid gap-8 ${liveBlogPosts.length >= 3 ? 'md:grid-cols-3' : liveBlogPosts.length === 2 ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'max-w-lg mx-auto'}`}>
              {liveBlogPosts.map((blog: any, index: number) => (
                <Link key={index} to={`/blog/${blog.slug}`}>
                  <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-0 shadow-lg h-full">
                    {blog.cover_image && (
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img src={blog.cover_image} alt={blog.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
                        {blog.category && (
                          <div className="absolute top-4 left-4">
                            <Badge variant="outline" className="bg-background/90 backdrop-blur-sm">{blog.category}</Badge>
                          </div>
                        )}
                      </div>
                    )}
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-2">{blog.reading_time_minutes || Math.max(1, Math.ceil((blog.content || '').split(/\s+/).length / 200))} min read</p>
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{blog.title}</h3>
                      {blog.excerpt && <p className="text-muted-foreground leading-relaxed">{blog.excerpt}</p>}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <Link to="/blog">View All Articles <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Service Areas Section */}
      <section className="py-20 pb-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Where We Fly</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Service Areas in Texas</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Peak Valley Aerials serves clients throughout Texas, with primary operations in the state's largest metropolitan areas.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {serviceAreas.map((area, index) => (
              <Link key={index} to={area.link}>
                <Card className="overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all group">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={area.image} alt={area.name} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                      <MapPin className="h-6 w-6 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold text-white text-sm">{area.name}</h3>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-8">We also handle projects throughout Texas and neighboring states. <Link to="/contact" className="text-primary hover:underline">Contact us</Link> to discuss your project location.</p>
        </div>
      </section>

      {/* CTA Section with Carousel and Form */}
      <section className="py-8 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-4 md:p-6 lg:p-8">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full rounded-xl overflow-hidden">
                  <CTACarousel />
                </div>
              </div>
              
              <div className="p-6 md:p-10 lg:p-12">
                <p className="text-primary-foreground/80 text-sm md:text-base mb-2">Start Your Project</p>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-foreground mb-8">Peak Valley Aerials</h2>
                
                <QuoteForm variant="compact" formSource="Homepage" submitLabel="Get Your Free Quote" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Common Questions</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{pageData?.sections?.faq_heading || 'FAQs – Drone Photography Services'}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Find answers to the most common questions about our drone and aerial photography services.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="flex flex-col">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`} className="bg-background border border-border rounded-lg px-6">
                    <AccordionTrigger className="text-left font-medium text-foreground text-base hover:text-primary">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="rounded-2xl overflow-hidden max-h-[500px] 3xl:max-h-[700px] 4xl:max-h-[900px]">
              <img src={faqVertical} alt="Drone photography at golden hour" className="w-full h-full object-cover rounded-2xl" loading="lazy" />
            </div>
          </div>

          {/* Still have questions - centered below FAQ */}
          <div className="mt-12 max-w-2xl mx-auto text-center bg-primary rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-primary-foreground mb-4">Still have questions?</h3>
            <p className="text-primary-foreground/80 mb-6">Our team is ready to answer any questions about our drone photography services.</p>
            <Button size="lg" className="bg-background text-primary hover:bg-background/90" asChild>
              <Link to="/contact">
                <Phone className="mr-2 h-5 w-5" />
                Contact Us Today
              </Link>
            </Button>
            <div className="mt-4 text-primary-foreground/70 text-sm">
              Or call us at (281) 961-6324
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] 3xl:h-[700px] 4xl:h-[900px] relative group">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1770642.8678058137!2d-96.59042227644869!3d29.913642996722547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x67dc40d669ec3e85%3A0x58122a5f09808407!2sPeak%20Valley%20Aerials!5e0!3m2!1sen!2sin!4v1770705309477!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Peak Valley Aerials Location"
        />
        <a
          href="https://www.google.com/maps/place/Peak+Valley+Aerials/@29.913643,-96.590422,8z"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 bg-background text-foreground px-4 py-2 rounded-lg shadow-lg font-medium text-sm flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          <MapPin className="w-4 h-4" />
          Open in Google Maps
        </a>
      </section>
    </Layout>
  );
};

export default Index;
