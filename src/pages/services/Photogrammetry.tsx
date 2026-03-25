import PageMeta from '@/components/PageMeta';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { ArrowRight, CheckCircle, Map, Layers, Box, Mountain, Ruler, FileText, Award, Shield, Clock, Target, Phone, Mail, User, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import photogrammetryHero from '@/assets/photogrammetry-hero.jpg';
import photogrammetryVolumetric from '@/assets/photogrammetry-volumetric.jpg';
import miningQuarries from '@/assets/mining-quarries.png';
import landDevelopment from '@/assets/land-development.jpg';
import processSiteCapture from '@/assets/process-consultation.jpg';
import processDataCapture from '@/assets/process-data-capture.jpg';
import orthomosaicOverlay from '@/assets/orthomosaic-overlay.png';
import craneCloseup from '@/assets/crane-closeup.jpg';
import infrastructureOverpass from '@/assets/infrastructure-overpass.jpg';
import livingston from '@/assets/livingston-earthwork.jpg';
import pvaOrthomosaic from '@/assets/pva-orthomosaic.jpg';
import pvaPhotogrammetry from '@/assets/pva-photogrammetry.jpg';
import pvaMapping from '@/assets/pva-mapping.png';
import CTACarousel from '@/components/CTACarousel';
import TestimonialSection from '@/components/TestimonialSection';
import AnimatedStat from '@/components/AnimatedStat';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import ClientLogosMarquee from '@/components/ClientLogosMarquee';
import ServiceProcessCards from '@/components/ServiceProcessCards';

const Photogrammetry = () => {
  const services = [
    { title: 'Orthomosaic Maps', description: 'High-resolution, georeferenced 2D maps stitched from hundreds of overlapping aerial images.', icon: Map, image: pvaOrthomosaic },
    { title: '3D Terrain Models', description: 'Accurate digital surface and terrain models for planning, analysis, and visualization.', icon: Mountain, image: pvaPhotogrammetry },
    { title: 'Volumetric Analysis', description: 'Precise stockpile measurements and cut/fill calculations for earthwork projects.', icon: Box, image: photogrammetryVolumetric },
    { title: 'Contour Mapping', description: 'Detailed elevation contour lines for grading plans and site development.', icon: Layers, image: pvaMapping },
  ];

  const features = [
    'Survey-grade accuracy (±2cm)', 'Ground Control Point integration', 'Pix4D and DroneDeploy processing',
    'GeoTIFF and LAS file formats', 'CAD and BIM compatible outputs', 'Cloud-based project sharing',
    'Progress comparison overlays', 'Detailed written reports',
  ];

  const stats = [
    { value: '±2cm', label: 'Accuracy', icon: Target },
    { value: '100+', label: 'Mapping Projects', icon: Map },
    { value: '24-48hr', label: 'Processing', icon: Clock },
    { value: '$2M', label: 'Insurance', icon: Shield },
  ];

  const useCases = [
    { title: 'Construction Sites', description: 'Track earthwork progress, verify grades, and document as-built conditions with precision.', image: craneCloseup },
    { title: 'Mining & Quarries', description: 'Calculate stockpile volumes and monitor extraction progress over time with accuracy.', image: miningQuarries },
    { title: 'Land Development', description: 'Create topographic maps for site planning and engineering design workflows.', image: landDevelopment },
    { title: 'Infrastructure', description: 'Map roads, bridges, and utilities for planning, maintenance, and documentation.', image: infrastructureOverpass },
  ];

  const processSteps = [
    { step: '01', title: 'Site Analysis', description: 'We review your project requirements, establish ground control points, and plan flight paths.', image: processSiteCapture },
    { step: '02', title: 'Data Capture', description: 'Professional pilots capture overlapping imagery with precise GPS positioning.', image: processDataCapture },
    { step: '03', title: 'Processing', description: 'Advanced photogrammetry software processes imagery into accurate maps and models.', image: orthomosaicOverlay },
    { step: '04', title: 'Delivery', description: 'Receive CAD/GIS-ready files with detailed reports and cloud sharing access.', image: livingston },
  ];

  return (
    <Layout>
      <PageMeta title="Photogrammetry & 2D/3D Mapping Services - Houston, TX" description="Survey-grade photogrammetry, orthomosaic maps, 3D terrain models, and volumetric analysis with ±2cm accuracy. Professional drone mapping for construction and engineering." />
      <HeroSection imageSrc={photogrammetryHero} imageAlt="Photogrammetry mapping" overlayClassName="bg-gradient-to-r from-black/80 via-black/60 to-transparent"
        mobileTopContent={
          <>
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium"><Map className="w-4 h-4" />Survey-Grade Accuracy</div>
            <h1 className="text-3xl font-bold text-foreground leading-tight">Photogrammetry & 2D/3D Mapping</h1>
            <p className="text-base text-muted-foreground leading-relaxed">Transform aerial imagery into accurate, actionable maps and 3D models for surveying, construction, and analysis with centimeter-level precision.</p>
          </>
        }
        mobileBottomContent={
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild><Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link></Button>
            <Button size="lg" variant="outline" className="w-full" asChild><Link to="/projects">View Sample Maps</Link></Button>
          </div>
        }
      >
        <div className="container-custom relative z-10 py-32">
          <div className="max-w-3xl 4xl:max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6"><Map className="w-4 h-4" />Survey-Grade Accuracy</div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">Photogrammetry & 2D/3D Mapping</h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">Transform aerial imagery into accurate, actionable maps and 3D models for surveying, construction, and analysis with centimeter-level precision.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild><Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link></Button>
              <Button size="lg" variant="outline" className="border-white text-white bg-white/10 hover:bg-white/20" asChild><Link to="/projects">View Sample Maps</Link></Button>
            </div>
          </div>
        </div>
      </HeroSection>

      <section className="bg-primary py-8"><div className="container-custom"><div className="grid grid-cols-2 md:grid-cols-4 gap-6">{stats.map((stat, index) => (<AnimatedStat key={index} value={stat.value} label={stat.label} icon={stat.icon} />))}</div></div></section>

      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="text-center mb-16"><h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Mapping Deliverables</h2><p className="text-muted-foreground text-xl max-w-2xl mx-auto">From 2D orthomosaics to detailed 3D models, we deliver the data you need for informed decisions.</p></div>
          <div className="grid md:grid-cols-2 gap-8">{services.map((service, index) => (<Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300"><div className="relative aspect-video overflow-hidden"><img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" /><div className="absolute bottom-4 left-4 flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center"><service.icon className="w-5 h-5 text-primary-foreground" /></div><h3 className="text-xl font-semibold text-white">{service.title}</h3></div></div><CardContent className="p-6"><p className="text-muted-foreground">{service.description}</p></CardContent></Card>))}</div>
        </div>
      </section>

      <ClientLogosMarquee />

      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div><h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Survey-Grade Accuracy</h2><p className="text-muted-foreground text-lg mb-8">Our photogrammetry workflows combine professional-grade equipment with ground control points to achieve centimeter-level accuracy for your most demanding projects.</p><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{features.map((feature, index) => (<div key={index} className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /><span className="text-foreground">{feature}</span></div>))}</div></div>
            <div className="relative"><img src={pvaPhotogrammetry} alt="3D model example" className="rounded-2xl shadow-2xl" loading="lazy" decoding="async" /><div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl"><Ruler className="w-8 h-8 mb-2" /><div className="text-3xl font-bold">±2cm</div><div className="text-sm">Accuracy</div></div></div>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 section-padding">
        <div className="container-custom">
          <div className="text-center mb-16"><h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Industry Applications</h2><p className="text-xl text-muted-foreground max-w-2xl mx-auto">Photogrammetry delivers value across multiple industries and use cases.</p></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">{useCases.map((useCase, index) => (<Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow"><div className="relative aspect-[4/3] overflow-hidden"><img src={useCase.image} alt={useCase.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" /><h3 className="absolute bottom-3 left-3 text-lg font-semibold text-white">{useCase.title}</h3></div><CardContent className="p-4"><p className="text-muted-foreground text-sm">{useCase.description}</p></CardContent></Card>))}</div>
        </div>
      </section>

      <ServiceProcessCards title="Our Process" subtitle="A systematic approach ensures accuracy and reliability on every mapping project." steps={processSteps} />
      <TestimonialSection />
      <ImageMarqueeStrip seed={6} />

      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="bg-primary rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[400px] lg:min-h-[500px] p-6"><div className="h-full rounded-2xl overflow-hidden"><CTACarousel /></div></div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">Need Accurate Site Data?</h2>
                <p className="text-primary-foreground/90 mb-8 text-lg">Contact us to discuss your mapping requirements and receive a custom quote.</p>
                <QuoteForm variant="compact" defaultService="Photogrammetry & 2D/3D Mapping" formSource="Photogrammetry Page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Photogrammetry;
