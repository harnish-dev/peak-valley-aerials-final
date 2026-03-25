import PageMeta from '@/components/PageMeta';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { ArrowRight, CheckCircle, Layers, Database, Globe, MapPin, BarChart3, Award, Shield, Clock, Users, Phone, Mail, User, Star, FileSpreadsheet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import gisHero from '@/assets/gis-hero.jpg';
import gisSpatial from '@/assets/gis-spatial.jpg';
import gisCustom from '@/assets/gis-custom.jpg';
import gisDataIntegration from '@/assets/gis-data-integration.jpg';
import gisWebMap from '@/assets/gis-web-map.jpg';
import gisAssetMgmt from '@/assets/gis-asset-management.jpg';
import gisUtilityMapping from '@/assets/gis-utility-mapping.jpg';
import gisChoroTexas from '@/assets/gis-choropleth-texas.jpg';
import gisDrivetimeMap from '@/assets/gis-drivetime-map.jpg';
import gisCartographyPanel from '@/assets/gis-cartography-panel.jpg';
// Real project images
import gisRealHeatmap from '@/assets/gis-real-heatmap.jpg';
import gisRealCadOverlay from '@/assets/gis-real-cad-overlay.jpg';
import gisRealWetlandMap from '@/assets/gis-real-wetland-map.jpg';
import CTACarousel from '@/components/CTACarousel';
import TestimonialSection from '@/components/TestimonialSection';
import AnimatedStat from '@/components/AnimatedStat';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import ClientLogosMarquee from '@/components/ClientLogosMarquee';
import ServiceProcessCards from '@/components/ServiceProcessCards';

const GISServices = () => {
  const services = [
    { 
      title: 'Spatial Analysis', 
      description: 'Advanced geographic analysis to identify patterns, relationships, and trends in your data.',
      icon: BarChart3,
      image: gisSpatial
    },
    { 
      title: 'Custom Mapping', 
      description: 'Tailored maps that visualize your data in meaningful, actionable ways.',
      icon: MapPin,
      image: gisCustom
    },
    { 
      title: 'Data Integration', 
      description: 'Combine drone data with existing GIS layers for comprehensive spatial databases.',
      icon: Database,
      image: gisDataIntegration
    },
    { 
      title: 'Web Map Services', 
      description: 'Interactive online maps for stakeholder access and collaboration.',
      icon: Globe,
      image: gisWebMap
    },
  ];

  const features = [
    'ESRI ArcGIS Pro expertise',
    'QGIS open-source solutions',
    'Shapefile and GeoJSON outputs',
    'Coordinate system transformations',
    'Multi-layer data integration',
    'Custom symbology and styling',
    'Attribute table management',
    'Web map publishing',
  ];

  const stats = [
    { value: '50+', label: 'GIS Projects', icon: MapPin },
    { value: '100%', label: 'Data Accuracy', icon: FileSpreadsheet },
    { value: '48hr', label: 'Processing', icon: Clock },
    { value: '$2M', label: 'Insurance', icon: Shield },
  ];

  const useCases = [
    { 
      title: 'Asset Management', 
      description: 'Track and manage infrastructure assets with precise geolocation and attribute data.',
      image: gisAssetMgmt
    },
    { 
      title: 'Environmental Analysis', 
      description: 'Analyze land use, vegetation, and environmental conditions for compliance and planning.',
      image: gisRealWetlandMap
    },
    { 
      title: 'Urban Planning', 
      description: 'Support city planning with detailed spatial analysis and visualization tools.',
      image: gisRealCadOverlay
    },
    { 
      title: 'Utility Mapping', 
      description: 'Create accurate maps of utility networks for maintenance and expansion planning.',
      image: gisUtilityMapping
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Data Collection',
      description: 'We capture drone imagery and integrate with your existing data sources.',
      image: gisRealHeatmap
    },
    {
      step: '02',
      title: 'Processing',
      description: 'Advanced software processes and georeferences all spatial data.',
      image: gisCartographyPanel
    },
    {
      step: '03',
      title: 'Analysis',
      description: 'GIS specialists perform spatial analysis based on your requirements.',
      image: gisChoroTexas
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Receive industry-standard files ready for your GIS platform.',
      image: gisDrivetimeMap
    },
  ];


  return (
    <Layout>
      <PageMeta title="GIS Services & Geospatial Analysis - Houston, TX" description="Professional GIS mapping, spatial analysis, and geospatial data services for construction, infrastructure, and land development projects in Texas." />
      <HeroSection imageSrc={gisHero} imageAlt="GIS mapping" overlayClassName="bg-gradient-to-r from-black/80 via-black/60 to-transparent"
        mobileTopContent={
          <>
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
              <Layers className="w-4 h-4" />
              Spatial Intelligence
            </div>
            <h1 className="text-3xl font-bold text-foreground leading-tight">GIS Services</h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Transform drone-captured data into powerful Geographic Information System layers for analysis, visualization, and informed decision-making.
            </p>
          </>
        }
        mobileBottomContent={
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full" asChild>
              <Link to="/projects">View Sample Maps</Link>
            </Button>
          </div>
        }
      >
        <div className="container-custom relative z-10 py-32">
          <div className="max-w-3xl 4xl:max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Layers className="w-4 h-4" />
              Spatial Intelligence
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              GIS Services
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              Transform drone-captured data into powerful Geographic Information System layers 
              for analysis, visualization, and informed decision-making.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <Link to="/contact">
                  Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white bg-white/10 hover:bg-white/20" asChild>
                <Link to="/projects">View Sample Maps</Link>
              </Button>
            </div>
          </div>
        </div>
      </HeroSection>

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

      {/* Services Grid */}
      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">GIS Capabilities</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              From spatial analysis to web mapping, we deliver GIS solutions tailored to your needs.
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
            <div className="relative">
              <img
                src={gisRealHeatmap}
                alt="GIS data layers"
                className="rounded-2xl shadow-2xl"
                loading="lazy" decoding="async"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <Database className="w-8 h-8 mb-2" />
                <div className="text-lg font-bold">Industry</div>
                <div className="text-sm">Standard Formats</div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Industry-Standard Tools
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We work with leading GIS platforms to ensure your data integrates seamlessly 
                with existing workflows and systems.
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
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-muted/30 section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Industry Applications</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              GIS delivers value across multiple industries and use cases.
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
                  <h3 className="absolute bottom-3 left-3 text-lg font-semibold text-white">{useCase.title}</h3>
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
        subtitle="A systematic approach ensures data quality and compatibility."
        steps={processSteps}
      />

      <TestimonialSection />

      <ImageMarqueeStrip seed={7} />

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
                  Ready to Leverage GIS?
                </h2>
                <p className="text-primary-foreground/90 mb-8 text-lg">
                  Contact us to discuss how GIS integration can enhance your project data.
                </p>

                <QuoteForm variant="compact" defaultService="GIS Services" formSource="GIS Services Page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GISServices;
