import PageMeta from '@/components/PageMeta';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { ArrowRight, CheckCircle, Camera, Play, Building2, Home, Calendar, Award, Shield, Clock, Users, Zap, Phone, Mail, User, Layers, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import { pvaImages } from '@/lib/pvaImages';
import CTACarousel from '@/components/CTACarousel';
import TestimonialSection from '@/components/TestimonialSection';
import AnimatedStat from '@/components/AnimatedStat';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import ClientLogosMarquee from '@/components/ClientLogosMarquee';
import ServiceProcessCards from '@/components/ServiceProcessCards';
import aerialHero from '@/assets/aerial-hero.jpg';
import aerial4k from '@/assets/aerial-4k.jpg';
import aerialConstruction from '@/assets/aerial-construction-progress.jpg';
import aerialRealEstate from '@/assets/aerial-real-estate.jpg';
import aerialEvent from '@/assets/aerial-event.jpg';
import aerialEquip from '@/assets/aerial-professional-equip.jpg';
import processPreflight from '@/assets/process-preflight.jpg';
import processCapture from '@/assets/process-capture.jpg';
import processPostproduction from '@/assets/process-postproduction.jpg';
import processDelivery from '@/assets/process-delivery2.jpg';

const AerialPhotography = () => {
  const services = [
    { 
      title: 'Construction Progress', 
      description: 'Weekly or monthly aerial documentation to track your project from groundbreaking to completion.',
      icon: Building2,
      image: aerialConstruction
    },
    { 
      title: 'Real Estate Marketing', 
      description: 'Stunning property photography that showcases homes and commercial buildings from their best angles.',
      icon: Home,
      image: aerialRealEstate
    },
    { 
      title: '4K Video Production', 
      description: 'Cinematic drone footage for marketing, corporate videos, and promotional content.',
      icon: Play,
      image: aerial4k
    },
    { 
      title: 'Event Coverage', 
      description: 'Capture festivals, corporate events, and special occasions from a unique aerial perspective.',
      icon: Calendar,
      image: aerialEvent
    },
  ];

  const features = [
    'DJI Mavic 3 Cine and Matrice 4E drones',
    '5.1K and 4K video at up to 120fps',
    '20MP+ high-resolution still photography',
    'RAW and edited file delivery',
    'Same-day rush delivery available',
    'FAA Part 107 certified pilots',
    '$2M liability insurance coverage',
    'Airspace authorization management',
  ];

  const stats = [
    { value: '500+', label: 'Aerial Projects', icon: Camera },
    { value: '100%', label: 'Client Satisfaction', icon: Award },
    { value: '24-48hr', label: 'Turnaround', icon: Clock },
    { value: '$2M', label: 'Insurance', icon: Shield },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Pre-Flight Planning',
      description: 'We analyze your location, check airspace restrictions, and plan optimal flight paths for the best shots.',
      image: processPreflight
    },
    {
      step: '02',
      title: 'Professional Capture',
      description: 'FAA-certified pilots use professional-grade equipment to capture stunning aerial imagery.',
      image: processCapture
    },
    {
      step: '03',
      title: 'Post-Production',
      description: 'Our team color grades, edits, and enhances your footage to deliver polished, professional content.',
      image: processPostproduction
    },
    {
      step: '04',
      title: 'Fast Delivery',
      description: 'Receive your final files in multiple formats, optimized for your specific use case.',
      image: processDelivery
    },
  ];


  return (
    <Layout>
      <PageMeta title="Aerial Photography & Videography Services - Houston, TX" description="Professional drone photography and 4K videography for construction, real estate, events, and commercial projects in Houston and across Texas." />
      <HeroSection imageSrc={aerialHero} imageAlt="Aerial drone photography" overlayClassName="bg-gradient-to-r from-black/80 via-black/50 to-transparent"
        mobileTopContent={
          <>
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
              <Camera className="w-4 h-4" />
              Professional Drone Services
            </div>
            <h1 className="text-3xl font-bold text-foreground leading-tight">Aerial Photography & Videography</h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Capture stunning perspectives of your projects, properties, and events with our professional drone photography and cinematic 4K videography services.
            </p>
          </>
        }
        mobileBottomContent={
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link to="/contact">Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full" asChild>
              <Link to="/projects">View Our Work</Link>
            </Button>
          </div>
        }
      >
        <div className="container-custom relative z-10 py-32">
          <div className="max-w-3xl 4xl:max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Camera className="w-4 h-4" />
              Professional Drone Services
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Aerial Photography & Videography
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              Capture stunning perspectives of your projects, properties, and events with our 
              professional drone photography and cinematic 4K videography services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <Link to="/contact">
                  Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white bg-white/10 hover:bg-white/20" asChild>
                <Link to="/projects">View Our Work</Link>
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
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">What We Capture</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              From construction sites to luxury properties, we deliver compelling aerial content for every industry.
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
                Professional Equipment & Expertise
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We use the latest drone technology and professional cameras to deliver stunning results that exceed expectations.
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
                src={aerialEquip}
                alt="Professional drone equipment"
                className="rounded-2xl shadow-2xl"
                loading="lazy" decoding="async"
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

      {/* Process Section with Cards */}
      <ServiceProcessCards 
        title="Our Process"
        subtitle="A streamlined workflow designed to deliver exceptional results on every project."
        steps={processSteps}
      />

      <TestimonialSection />

      <ImageMarqueeStrip seed={4} />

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
                  Ready to Elevate Your Visuals?
                </h2>
                <p className="text-primary-foreground/90 mb-8 text-lg">
                  Contact us today for a free consultation and discover how aerial photography can transform your project.
                </p>

                <QuoteForm variant="compact" defaultService="Aerial Photography & Videography" formSource="Aerial Photography Page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AerialPhotography;