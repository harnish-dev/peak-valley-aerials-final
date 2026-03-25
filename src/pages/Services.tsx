import PageMeta from '@/components/PageMeta';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { ArrowRight, CheckCircle, Camera, Video, Map, Layers, Eye, Compass, Play, Award, Shield, Zap, Clock, Users, Phone, Mail, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import CTACarousel from '@/components/CTACarousel';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import { usePageContent } from '@/hooks/usePageContent';
import serviceAerial from '@/assets/service-aerial.jpg';
import serviceGround from '@/assets/service-ground.jpg';
import servicePhotogrammetry from '@/assets/service-photogrammetry.jpg';
import serviceGis from '@/assets/service-gis.jpg';
import controllerCloseup from '@/assets/controller-closeup.jpg';
import orthomosaicOverlay from '@/assets/orthomosaic-overlay.png';
import pilotAction from '@/assets/pilot-action-drone.jpg';
import globalHouston from '@/assets/global-houston-twilight.jpg';
import processConsultation from '@/assets/process-consultation.jpg';
import processFlightPlanning from '@/assets/process-flight-planning.jpg';
import processDataCapture from '@/assets/process-data-capture.jpg';
import processProcessing from '@/assets/process-processing.jpg';
import processDelivery from '@/assets/process-delivery.jpg';
const Services = () => {
  const { data: pageData } = usePageContent('services');
  const services = [{
    title: 'Aerial Photography & Videography',
    description: 'Stunning 4K drone footage and high-resolution photography for construction, real estate, events, and marketing campaigns.',
    features: ['4K Ultra HD video capture', 'High-resolution still photography', 'Construction progress documentation', 'Real estate marketing', 'Event coverage'],
    icon: Camera,
    image: serviceAerial,
    link: '/services/aerial-photography/'
  }, {
    title: 'Ground Photography & Videography',
    description: 'Professional ground-level documentation to complement aerial shots for complete project coverage and marketing materials.',
    features: ['Interior and exterior photography', 'Video walkthroughs', 'Time-lapse documentation', 'Marketing content creation', '360° panoramas'],
    icon: Video,
    image: serviceGround,
    link: '/services/ground-photography/'
  }, {
    title: 'Photogrammetry & 2D/3D Mapping',
    description: 'Create accurate orthomosaic maps and detailed 3D models from aerial imagery for surveys, analysis, and planning.',
    features: ['Orthomosaic mapping', '3D terrain models', 'Volumetric calculations', 'Contour mapping', 'As-built documentation'],
    icon: Map,
    image: servicePhotogrammetry,
    link: '/services/photogrammetry/'
  }, {
    title: 'GIS Services',
    description: 'Geographic Information System integration for spatial analysis, mapping, and data visualization across your projects.',
    features: ['Spatial data analysis', 'Custom map creation', 'Data layer integration', 'Asset management mapping', 'Environmental analysis'],
    icon: Layers,
    image: serviceGis,
    link: '/services/gis-services/'
  }, {
    title: 'Augmented Reality Overlays',
    description: 'Trimble SiteVision and Pix4Dcatch AR technology to visualize underground utilities, proposed designs, and BIM models on-site in real-time.',
    features: ['Underground utility visualization', 'BIM model overlay', 'Design verification on-site', 'Clash detection', 'Stakeholder presentations'],
    icon: Eye,
    image: orthomosaicOverlay,
    link: '/services/ar-overlays/'
  }, {
    title: 'LiDAR & Virtual Walkthroughs (Coming Soon)',
    description: 'High-precision LiDAR scanning and immersive virtual tour experiences for detailed site documentation and remote viewing. Coming soon.',
    features: ['High-density point clouds', 'CAD/BIM integration', 'Virtual site tours', 'As-built verification', 'Vegetation analysis'],
    icon: Compass,
    image: controllerCloseup,
    link: '/services/lidar-virtual-tours/'
  }];

  const processSteps = [{
    step: '01',
    title: 'Consultation',
    description: 'We discuss your project goals, timeline, deliverables, and any special requirements or restrictions.',
    image: processConsultation
  }, {
    step: '02',
    title: 'Flight Planning',
    description: 'Our team plans optimal flight paths, checks airspace restrictions, and prepares all equipment.',
    image: processFlightPlanning
  }, {
    step: '03',
    title: 'Data Capture',
    description: 'FAA-certified pilots capture high-quality aerial and ground imagery using professional equipment.',
    image: processDataCapture
  }, {
    step: '04',
    title: 'Processing',
    description: 'We process, edit, and create deliverables including maps, models, and polished video content.',
    image: processProcessing
  }, {
    step: '05',
    title: 'Delivery',
    description: 'Receive your final files with ongoing support, revisions, and integration assistance as needed.',
    image: processDelivery
  }];

  const stats = [
    { value: '500+', label: 'Projects Completed', icon: Award },
    { value: '100%', label: 'Client Satisfaction', icon: Award },
    { value: '24-48hr', label: 'Turnaround Available', icon: Clock },
    { value: '$2M', label: 'Insurance Coverage', icon: Shield },
  ];

  const benefits = [
    {
      title: "FAA Part 107 Certified",
      description: "All pilots hold commercial drone licenses with spotless safety records and ongoing training.",
      icon: Award
    },
    {
      title: "Enterprise Equipment",
      description: "DJI Mavic 3 Cine, Matrice 4E with Zenmuse cameras and LiDAR sensors.",
      icon: Camera
    },
    {
      title: "Rapid Turnaround",
      description: "24-48 hour delivery for standard projects with same-day rush options available.",
      icon: Zap
    },
    {
      title: "Full Insurance",
      description: "$2M liability coverage for complete peace of mind on every project we undertake.",
      icon: Shield
    }
  ];

  return (
    <Layout transparentNav>
      <PageMeta title={pageData?.meta_title || "Drone Photography & Mapping Services in Houston, TX"} description={pageData?.meta_description || "Aerial photography, photogrammetry, 3D mapping, GIS services, LiDAR scanning, and AR overlays. Professional drone services for construction, real estate & more."} />
      <HeroSection
        imageSrc={globalHouston}
        imageAlt="Professional drone services"
        overlayClassName="bg-gradient-to-r from-black/80 via-black/60 to-transparent"
        mobileTopContent={
          <>
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
              <Award className="w-4 h-4" />
              FAA Part 107 Certified
            </div>
            <h1 className="text-3xl font-bold text-foreground leading-tight">
              {pageData?.hero_heading || 'Professional Drone & Aerial Services'}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {pageData?.hero_subheading || 'From stunning aerial photography to precision mapping and 3D modeling, we deliver comprehensive drone services backed by cutting-edge equipment and years of experience.'}
            </p>
          </>
        }
        mobileBottomContent={
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full" asChild>
              <Link to="/projects">View Our Portfolio</Link>
            </Button>
          </div>
        }
      >
        <div className="container-custom relative z-10 py-32">
          <div className="max-w-3xl 3xl:max-w-4xl 4xl:max-w-5xl">
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              FAA Part 107 Certified
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {pageData?.hero_heading || 'Professional Drone & Aerial Services'}
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              {pageData?.hero_subheading || 'From stunning aerial photography to precision mapping and 3D modeling, we deliver comprehensive drone services backed by cutting-edge equipment and years of experience.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <Link to="/contact">
                  Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white bg-white text-black hover:bg-white/90 hover:text-black" asChild>
                <Link to="/projects">View Our Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </HeroSection>

      {/* Stats Bar */}
      <section className="bg-primary py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-4 justify-center">
                <stat.icon className="w-8 h-8 text-primary-foreground/80" />
                <div>
                  <div className="text-2xl lg:text-3xl font-bold text-primary-foreground">{stat.value}</div>
                  <div className="text-sm text-primary-foreground/80">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-foreground">{pageData?.sections?.services_heading || 'Complete Aerial Solutions'}</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {pageData?.sections?.services_subtitle || 'Specialized expertise across all aspects of drone photography, mapping, and data capture.'}
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 3xl:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link key={index} to={service.link}>
                <Card className="hover:shadow-xl transition-all duration-300 border-border hover:border-primary/50 h-full group overflow-hidden">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-primary/90 flex items-center justify-center">
                          <service.icon className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold text-white group-hover:text-primary-foreground transition-colors">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.slice(0, 4).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="ml-1 w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-foreground">{pageData?.sections?.process_heading || 'Our Proven Process'}</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {pageData?.sections?.process_subtitle || 'A streamlined 5-step workflow ensures every project is completed on time, within budget, and to the highest quality standards.'}
            </p>
          </div>

          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <div 
                key={index} 
                className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl">
                    <img 
                      src={step.image} 
                      alt={step.title} 
                      className="w-full aspect-video object-cover"
                    />
                    <div className="absolute top-4 left-4 w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-xl">{step.step}</span>
                    </div>
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="text-3xl font-bold text-foreground mb-4">{step.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-muted/30 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground">
                {pageData?.sections?.why_heading || 'Why Choose Peak Valley Aerials?'}
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {pageData?.sections?.why_body || 'We combine technical expertise with creative vision to deliver exceptional results that exceed expectations on every project.'}
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{benefit.title}</h4>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src={pilotAction} 
                alt="Professional drone pilot in action"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <Award className="w-8 h-8 mb-2" />
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm">Projects Delivered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ImageMarqueeStrip seed={3} />

      {/* CTA Section with Form */}
      <section className="bg-muted/30 section-padding">
        <div className="container-custom">
          <div className="bg-primary rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Left - Image Carousel */}
              <div className="relative min-h-[400px] lg:min-h-[500px] p-6">
                <div className="h-full rounded-2xl overflow-hidden">
                  <CTACarousel />
                </div>
              </div>

              {/* Right - Contact Form */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-primary-foreground/90 mb-8 text-lg">
                  Contact us today for a free consultation and custom quote tailored to your specific needs.
                </p>

                <QuoteForm variant="compact" formSource="Services Page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;