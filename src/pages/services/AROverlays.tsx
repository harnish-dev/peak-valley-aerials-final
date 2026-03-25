import PageMeta from '@/components/PageMeta';
import { Link } from 'react-router-dom';
import QuoteForm from '@/components/QuoteForm';
import { ArrowRight, CheckCircle, Eye, Layers, AlertTriangle, Users, Smartphone, Award, Shield, Clock, Phone, Mail, User, Star, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Layout from '@/components/Layout';
import CTACarousel from '@/components/CTACarousel';
import TestimonialSection from '@/components/TestimonialSection';
import AnimatedStat from '@/components/AnimatedStat';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import ClientLogosMarquee from '@/components/ClientLogosMarquee';
import ServiceProcessCards from '@/components/ServiceProcessCards';
import VideoEmbed from '@/components/portal/VideoEmbed';

// Real project photos
import arRealRtkExcavation from '@/assets/ar-real-rtk-excavation.jpg';
import arRealLidarScan from '@/assets/ar-real-lidar-scan.jpg';
import arRealRtkSite from '@/assets/ar-real-rtk-site.jpg';
import arRealLidarCloseup from '@/assets/ar-real-lidar-closeup.jpg';
import arRealRtkUtilities from '@/assets/ar-real-rtk-utilities.jpg';

// AR-specific AI-generated images
import arHero from '@/assets/ar-hero.jpg';
import arBimOverlay from '@/assets/ar-bim-overlay.jpg';
import arStakeholderPresentation from '@/assets/ar-stakeholder-presentation.jpg';
import arModelPrep from '@/assets/ar-model-prep.jpg';
import arDocumentation from '@/assets/ar-documentation.jpg';

const AROverlays = () => {
  const services = [
    { 
      title: 'Underground Utilities', 
      description: 'See buried pipes, cables, and infrastructure overlaid on the real world before you dig.',
      icon: Layers,
      image: arRealRtkUtilities
    },
    { 
      title: 'BIM Model Overlay', 
      description: 'Visualize proposed designs directly on your job site to verify positioning and scale.',
      icon: Eye,
      image: arBimOverlay
    },
    { 
      title: 'Clash Detection', 
      description: 'Identify conflicts between existing conditions and proposed designs before construction.',
      icon: AlertTriangle,
      image: arRealLidarScan
    },
    { 
      title: 'Stakeholder Presentations', 
      description: 'Show clients and stakeholders exactly what will be built in the actual location.',
      icon: Users,
      image: arStakeholderPresentation
    },
  ];

  const features = [
    'Trimble SiteVision technology',
    'Pix4Dcatch / Pix4Dcloud',
    'Centimeter-level positioning',
    'Real-time AR visualization',
    'BIM/CAD model integration',
    'Underground utility overlay',
    'Photo documentation',
    'On-site training provided',
  ];

  const stats = [
    { value: 'cm', label: 'Level Accuracy', icon: Target },
    { value: '50+', label: 'AR Projects', icon: Eye },
    { value: 'Real', label: 'Time Overlay', icon: Clock },
    { value: '$2M', label: 'Insurance', icon: Shield },
  ];

  const benefits = [
    {
      title: 'Prevent Costly Mistakes',
      description: 'Identify utility conflicts and design issues before breaking ground.',
      icon: AlertTriangle
    },
    {
      title: 'Improve Communication',
      description: 'Show stakeholders exactly what will be built in the actual location.',
      icon: Users
    },
    {
      title: 'Verify Positioning',
      description: 'Confirm design placement and elevation before construction begins.',
      icon: Target
    },
    {
      title: 'Reduce Change Orders',
      description: 'Catch problems early when they are inexpensive to fix.',
      icon: Shield
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Model Preparation',
      description: 'We import your BIM/CAD models and utility data into the AR system.',
      image: arModelPrep
    },
    {
      step: '02',
      title: 'Site Calibration',
      description: 'High-accuracy GNSS positioning establishes precise real-world coordinates.',
      image: arRealRtkSite
    },
    {
      step: '03',
      title: 'AR Visualization',
      description: 'Walk your site and see designs, utilities, and data overlaid in real-time.',
      image: arRealRtkExcavation
    },
    {
      step: '04',
      title: 'Documentation',
      description: 'Capture photos and videos of AR overlays for records and presentations.',
      image: arDocumentation
    },
  ];

  const arVideos = [
    { platform: 'youtube' as const, id: 'z_TEoPjsWWQ', title: 'AR Overlay Demo — Underground Utilities' },
    { platform: 'youtube' as const, id: 'FV4bejaP1e8', title: 'AR Overlay Demo — BIM Visualization' },
  ];

  return (
    <Layout>
      <PageMeta title="Augmented Reality Overlays for Construction - Houston, TX" description="AR overlay services for construction projects — visualize plans overlaid on real job sites. Improve communication, reduce errors, and streamline approvals." />
      {/* Mobile Hero */}
      <section className="md:hidden">
        <div className="bg-background px-4 pt-20 pb-4 flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
            <Eye className="w-4 h-4" />
            See the Invisible
          </div>
          <h1 className="text-3xl font-bold text-foreground leading-tight">Augmented Reality Overlays</h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Visualize underground utilities, proposed designs, and BIM models overlaid on your actual job site using Trimble SiteVision and Pix4Dcatch technology.
          </p>
        </div>
        <div className="px-4 pb-4">
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
            <img src={arHero} alt="AR overlay technology on construction site" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="bg-background px-4 pb-8 flex flex-col items-center space-y-3">
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link to="/contact">Schedule a Demo <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full" asChild>
              <Link to="/projects">See It In Action</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Desktop Hero */}
      <section className="relative min-h-[70vh] hidden md:flex items-center pt-20">
        <div className="absolute inset-0">
          <img
            src={arHero}
            alt="AR overlay technology on construction site"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>
        
        <div className="container-custom relative z-10 py-32">
          <div className="max-w-3xl 4xl:max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Eye className="w-4 h-4" />
              See the Invisible
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Augmented Reality Overlays
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
               Visualize underground utilities, proposed designs, and BIM models overlaid on your 
               actual job site using Trimble SiteVision and Pix4Dcatch technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <Link to="/contact">
                  Schedule a Demo <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white bg-white/10 hover:bg-white/20" asChild>
                <Link to="/projects">See It In Action</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <AnimatedStat key={index} value={stat.value} label={stat.label} icon={stat.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* AR Demo Videos */}
      <VideoEmbed videos={arVideos} title="AR Overlay Demos" />

      {/* What is AR Section */}
      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                What is Trimble SiteVision & Pix4Dcatch?
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Trimble SiteVision is a powerful augmented reality system that lets you see 3D models, 
                underground utilities, and design data overlaid on the real-world job site through a 
                smartphone or tablet.
              </p>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Pix4Dcatch captures 3D data using your device's camera and LiDAR sensor, which can then be processed and showcased via Pix4Dcloud for easy stakeholder access and collaboration.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                By combining high-accuracy GNSS positioning with AR technology, you can walk around your 
                site and see exactly where proposed structures, buried utilities, and design elements 
                will be located.
              </p>
            </div>
            <div className="relative">
              <img
                src={arRealRtkExcavation}
                alt="SiteVision AR device in use on construction site"
                className="rounded-2xl shadow-2xl"
                loading="lazy" decoding="async"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <Smartphone className="w-8 h-8 mb-2" />
                <div className="text-lg font-bold">See It</div>
                <div className="text-sm">Before You Build</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-muted/30 section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">AR Applications</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Augmented reality transforms how you visualize and verify project data in the field.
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

      <ClientLogosMarquee />

      {/* Benefits Section */}
      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Why Use AR?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Augmented reality technology delivers real ROI by preventing costly mistakes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img
                src={arRealLidarCloseup}
                alt="AR technology capabilities display"
                className="rounded-2xl shadow-2xl"
                loading="lazy" decoding="async"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <Target className="w-8 h-8 mb-2" />
                <div className="text-lg font-bold">±2cm</div>
                <div className="text-sm">Accuracy</div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Technology & Capabilities
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Our AR system combines high-accuracy positioning with advanced visualization 
                to bring your data to life on the job site.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 bg-background p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <ServiceProcessCards 
        title="How It Works"
        subtitle="A streamlined workflow from model import to on-site visualization."
        steps={processSteps}
      />

      <TestimonialSection />

      <ImageMarqueeStrip seed={8} />

      {/* CTA Section */}
      <section className="bg-background section-padding">
        <div className="container-custom">
          <div className="bg-primary rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[400px] lg:min-h-[500px] p-6">
                <div className="h-full rounded-2xl overflow-hidden">
                  <CTACarousel />
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
                  See Your Project Before Breaking Ground
                </h2>
                <p className="text-primary-foreground/90 mb-8 text-lg">
                  Schedule an AR demonstration and discover how this technology can prevent costly mistakes.
                </p>
                <QuoteForm variant="compact" defaultService="Augmented Reality Overlays" formSource="AR Overlays Page" submitLabel="Request Free Demo" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AROverlays;
