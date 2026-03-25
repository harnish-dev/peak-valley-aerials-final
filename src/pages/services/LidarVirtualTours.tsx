import PageMeta from '@/components/PageMeta';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { ArrowRight, CheckCircle, Compass, Box, Eye, TreePine, Building, FileCode, Award, Shield, Clock, Phone, Mail, User, Layers, Star, Scan } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Layout from '@/components/Layout';
import { pvaImages } from '@/lib/pvaImages';
import CTACarousel from '@/components/CTACarousel';
import TestimonialSection from '@/components/TestimonialSection';
import AnimatedStat from '@/components/AnimatedStat';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import ClientLogosMarquee from '@/components/ClientLogosMarquee';
import ServiceProcessCards from '@/components/ServiceProcessCards';

const LidarVirtualTours = () => {
  const services = [
    { 
      title: 'LiDAR Point Clouds', 
      description: 'Millions of precisely measured points capturing every detail of your site or structure.',
      icon: Compass,
      image: pvaImages.lidar.pointCloud
    },
    { 
      title: '3D As-Built Models', 
      description: 'Accurate digital twins of existing conditions for design and renovation projects.',
      icon: Box,
      image: pvaImages.photogrammetry.model3d
    },
    { 
      title: 'Virtual Walkthroughs', 
      description: 'Immersive 3D tours that let stakeholders explore sites remotely from anywhere.',
      icon: Eye,
      image: pvaImages.construction.documentation
    },
    { 
      title: 'Vegetation Analysis', 
      description: 'Penetrate tree canopy to map terrain and assess forestry conditions.',
      icon: TreePine,
      image: pvaImages.aerial.landscape
    },
  ];

  const features = [
    'Zenmuse L2 LiDAR sensor',
    '5 returns per pulse',
    'Up to 240,000 points/second',
    'LAS and LAZ file formats',
    'CAD and BIM integration',
    'Classified point clouds',
    'Digital Terrain Models (DTM)',
    'Digital Surface Models (DSM)',
  ];

  const stats = [
    { value: '240K', label: 'Points/Second', icon: Scan },
    { value: '5', label: 'Returns/Pulse', icon: Compass },
    { value: '±2cm', label: 'Accuracy', icon: Box },
    { value: '$2M', label: 'Insurance', icon: Shield },
  ];

  const useCases = [
    { 
      title: 'Infrastructure Inspection', 
      description: 'Capture detailed as-built conditions of bridges, roads, and utilities for engineering analysis.',
      icon: Building,
      image: pvaImages.aerial.cityscape
    },
    { 
      title: 'Forestry & Land Management', 
      description: 'Map terrain beneath vegetation and assess tree height, density, and health.',
      icon: TreePine,
      image: pvaImages.aerial.landscape
    },
    { 
      title: 'BIM Integration', 
      description: 'Create accurate existing conditions models for renovation and retrofit projects.',
      icon: FileCode,
      image: pvaImages.construction.siteProgress
    },
    { 
      title: 'Mining & Excavation', 
      description: 'High-accuracy volumetric calculations and pit progression monitoring.',
      icon: Box,
      image: pvaImages.aerial.industrial
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Flight Planning',
      description: 'We design optimal flight paths for maximum coverage and point density.',
      image: pvaImages.drone.matrice
    },
    {
      step: '02',
      title: 'LiDAR Capture',
      description: 'Professional pilots capture millions of precisely positioned data points.',
      image: pvaImages.lidar.scan
    },
    {
      step: '03',
      title: 'Processing',
      description: 'Point cloud classification, filtering, and model generation.',
      image: pvaImages.lidar.pointCloud
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Receive CAD/BIM-ready files with documentation and support.',
      image: pvaImages.photogrammetry.model3d
    },
  ];


  return (
    <Layout>
      <PageMeta title="LiDAR Scanning & Virtual Tours - Houston, TX" description="Professional LiDAR scanning and immersive virtual tour services for architecture, construction, and real estate in Houston. Millimeter-accurate 3D point clouds." />
      {/* Mobile Hero */}
      <section className="md:hidden">
        <div className="bg-background px-4 pt-20 pb-4 flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
            <Compass className="w-4 h-4" />
            Coming Soon
          </div>
          <h1 className="text-3xl font-bold text-foreground leading-tight">LiDAR & Virtual Walkthroughs</h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            This service is coming soon. We're expanding our capabilities to include high-precision LiDAR scanning and immersive virtual tour experiences.
          </p>
        </div>
        <div className="px-4 pb-4">
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
            <img src={pvaImages.lidar.pointCloud} alt="LiDAR scanning" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="bg-background px-4 pb-8 flex flex-col items-center space-y-3">
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full" asChild>
              <Link to="/projects">View Sample Data</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Desktop Hero */}
      <section className="relative min-h-[70vh] hidden md:flex items-center pt-20">
        <div className="absolute inset-0">
          <img
            src={pvaImages.lidar.pointCloud}
            alt="LiDAR scanning"
            className="w-full h-full object-cover"
            loading="lazy" decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>
        
        <div className="container-custom relative z-10 py-32">
          <div className="max-w-3xl 4xl:max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Compass className="w-4 h-4" />
              Coming Soon
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              LiDAR & Virtual Walkthroughs
            </h1>
            <p className="text-xl text-white/90 mb-4 leading-relaxed max-w-2xl">
              This service is coming soon. We're expanding our capabilities to include high-precision LiDAR scanning and immersive virtual tour experiences.
            </p>
            <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-2xl">
              Contact us to be notified when this service launches.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <Link to="/contact">
                  Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white bg-white/10 hover:bg-white/20" asChild>
                <Link to="/projects">View Sample Data</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar with Counter Animation */}
      <section className="bg-primary py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <AnimatedStat key={index} value={stat.value} label={stat.label} icon={stat.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* What is LiDAR Section */}
      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={pvaImages.lidar.scan}
                alt="LiDAR point cloud"
                className="rounded-2xl shadow-2xl"
                loading="lazy" decoding="async"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <Scan className="w-8 h-8 mb-2" />
                <div className="text-lg font-bold">Millions</div>
                <div className="text-sm">of Points</div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                What is LiDAR?
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                LiDAR (Light Detection and Ranging) uses laser pulses to measure distances with extreme 
                precision. Our drone-mounted LiDAR sensors capture millions of points, creating detailed 
                3D point clouds of terrain and structures.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Unlike photogrammetry, LiDAR can penetrate vegetation to map the ground beneath, making 
                it ideal for forested areas, construction sites, and infrastructure inspection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-muted/30 section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">LiDAR Deliverables</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              From raw point clouds to processed models, we deliver data ready for your workflow.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy" decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                      <service.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <ClientLogosMarquee />

      {/* Features Section */}
      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Technical Specifications
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Our Zenmuse L2 LiDAR system delivers industry-leading accuracy and point density 
                for professional applications.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src={pvaImages.drone.matrice}
                alt="LiDAR drone"
                className="rounded-2xl shadow-2xl"
                loading="lazy" decoding="async"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <Compass className="w-8 h-8 mb-2" />
                <div className="text-2xl font-bold">240K</div>
                <div className="text-sm">Points/Second</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-muted/30 section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Industry Applications</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              LiDAR delivers value across industries that demand the highest accuracy.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy" decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <useCase.icon className="w-5 h-5 text-primary-foreground" />
                    <h3 className="text-lg font-semibold text-white">{useCase.title}</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-muted-foreground text-sm">{useCase.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section with Cards */}
      <ServiceProcessCards 
        title="Our Process"
        subtitle="A systematic approach ensures data quality and deliverable accuracy."
        steps={processSteps}
      />

      <TestimonialSection />

      <ImageMarqueeStrip seed={9} />

      {/* CTA Section with Form */}
      <section className="bg-background section-padding">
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
                  Need High-Accuracy Data?
                </h2>
                <p className="text-primary-foreground/90 mb-8 text-lg">
                  Contact us to discuss your LiDAR requirements and receive a custom quote.
                </p>

                <QuoteForm variant="compact" defaultService="LiDAR & Virtual Tours" formSource="LiDAR Virtual Tours Page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LidarVirtualTours;