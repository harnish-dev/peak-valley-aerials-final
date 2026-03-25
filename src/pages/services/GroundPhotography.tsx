import PageMeta from '@/components/PageMeta';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { ArrowRight, CheckCircle, Video, Camera, RotateCcw, Timer, Award, Shield, Clock, Users, Phone, Mail, User, Layers, Star, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import CTACarousel from '@/components/CTACarousel';
import TestimonialSection from '@/components/TestimonialSection';
import AnimatedStat from '@/components/AnimatedStat';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import ClientLogosMarquee from '@/components/ClientLogosMarquee';
import ServiceProcessCards from '@/components/ServiceProcessCards';
import groundHero from '@/assets/ground-hero.jpg';
import groundInterior from '@/assets/ground-interior.jpg';
import groundWalkthrough from '@/assets/ground-video-walkthrough.jpg';
import ground360 from '@/assets/ground-360.jpg';
import groundTimelapse from '@/assets/ground-timelapse.jpg';
import groundComplete from '@/assets/ground-complete.jpg';
import groundSiteAssess from '@/assets/ground-site-assessment.jpg';
import groundCapture from '@/assets/ground-capture.jpg';
import groundPostprod from '@/assets/ground-postprod.jpg';
import groundDelivery from '@/assets/ground-delivery.jpg';

const GroundPhotography = () => {
  const services = [
    { 
      title: 'Interior Photography', 
      description: 'Professional interior documentation for construction progress, real estate, and architectural portfolios.',
      icon: Camera,
      image: groundInterior
    },
    { 
      title: 'Video Walkthroughs', 
      description: 'Smooth, cinematic video tours that guide viewers through spaces with professional stabilization.',
      icon: Play,
      image: groundWalkthrough
    },
    { 
      title: '360° Panoramas', 
      description: 'Interactive panoramic images that let viewers explore spaces from every angle.',
      icon: RotateCcw,
      image: ground360
    },
    { 
      title: 'Time-Lapse', 
      description: 'Long-term time-lapse documentation that captures weeks or months of progress in seconds.',
      icon: Timer,
      image: groundTimelapse
    },
  ];

  const features = [
    'Nikon Z7 II professional camera',
    'Gimbal-stabilized video for smooth footage',
    '360° camera systems for virtual tours',
    'Professional lighting equipment',
    'Time-lapse camera installation',
    'Same-day editing available',
    'Integration with aerial footage',
    'HDR and RAW file delivery',
  ];

  const stats = [
    { value: '300+', label: 'Ground Projects', icon: Camera },
    { value: '100%', label: 'Client Satisfaction', icon: Award },
    { value: '24-48hr', label: 'Turnaround', icon: Clock },
    { value: '$2M', label: 'Insurance', icon: Shield },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Site Assessment',
      description: 'We evaluate lighting conditions, access points, and plan the optimal capture sequence.',
      image: groundSiteAssess
    },
    {
      step: '02',
      title: 'Professional Capture',
      description: 'Using professional cameras and stabilization, we document every angle and detail.',
      image: groundCapture
    },
    {
      step: '03',
      title: 'Post-Production',
      description: 'Color grading, stabilization, and editing transform raw footage into polished content.',
      image: groundPostprod
    },
    {
      step: '04',
      title: 'Delivery',
      description: 'Receive optimized files ready for your documentation, marketing, or archive needs.',
      image: groundDelivery
    },
  ];


  return (
    <Layout>
      <PageMeta title="Ground Photography & Videography Services - Houston, TX" description="Professional ground-level photography and videography for construction progress, interior documentation, and commercial real estate in Houston, Texas." />
      <HeroSection imageSrc={groundHero} imageAlt="Ground photography" overlayClassName="bg-gradient-to-r from-black/80 via-black/60 to-transparent"
        mobileTopContent={
          <>
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
              <Video className="w-4 h-4" />
              Complete Documentation
            </div>
            <h1 className="text-3xl font-bold text-foreground leading-tight">Ground Photography & Videography</h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Complete your project documentation with professional ground-level photography and video that perfectly complements our aerial services.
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
              <Video className="w-4 h-4" />
              Complete Documentation
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Ground Photography & Videography
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              Complete your project documentation with professional ground-level photography and video 
              that perfectly complements our aerial services.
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
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Ground-Level Services</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Professional photography and videography that captures every detail at ground level.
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
            <div className="relative order-2 lg:order-1">
              <img
                src={groundComplete}
                alt="Ground photography example"
                className="rounded-2xl shadow-2xl"
                loading="lazy" decoding="async"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <Camera className="w-8 h-8 mb-2" />
                <div className="text-3xl font-bold">4K</div>
                <div className="text-sm">Ultra HD Video</div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                The Complete Picture
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Ground photography provides essential context and detail that aerial shots can't capture. 
                We combine both for comprehensive documentation.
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

      {/* Process Section with Cards */}
      <ServiceProcessCards 
        title="Our Process"
        subtitle="A streamlined workflow designed to capture and deliver exceptional content."
        steps={processSteps}
      />

      <TestimonialSection />

      <ImageMarqueeStrip seed={5} />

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
                  Need Complete Documentation?
                </h2>
                <p className="text-primary-foreground/90 mb-8 text-lg">
                  Bundle aerial and ground photography for comprehensive project coverage at a discounted rate.
                </p>

                <QuoteForm variant="compact" defaultService="Ground Photography & Videography" formSource="Ground Photography Page" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GroundPhotography;