import PageMeta from '@/components/PageMeta';
import Layout from '@/components/Layout';
import QuoteForm from '@/components/QuoteForm';
import HeroSection from '@/components/HeroSection';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Award, Camera, MapPin, Shield, Plane, ArrowRight, CheckCircle, Target, Users, Zap, Globe, Play, Phone, Layers } from 'lucide-react';
import CTACarousel from '@/components/CTACarousel';
import { usePageContent } from '@/hooks/usePageContent';

import aboutHero from '@/assets/about-hero.jpg';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import aboutMission1 from '@/assets/about-mission-1.jpg';
import aboutMission2 from '@/assets/about-mission-2.jpg';
import babyCmo from '@/assets/baby-cmo.png';
import teamBrian from '@/assets/team-brian.jpg';

const About = () => {
  const { data: pageData } = usePageContent('about');

  const certifications = [
    { title: 'FAA Part 107', desc: 'Commercial drone pilot certification required for legal operations', icon: Shield },
    { title: '$2M Insurance', desc: 'Full liability coverage protecting you and your project', icon: CheckCircle },
    { title: 'Certificate in GIS', desc: 'Professional geospatial analysis and mapping credential from UCLA Extension', icon: Globe },
    { title: 'Pix4Dmapper Certified', desc: 'Advanced photogrammetry processing certification', icon: Camera },
  ];

  const values = [
    { title: 'Excellence', description: 'We deliver stunning visuals and precise data that exceed expectations on every project.', icon: Award },
    { title: 'Innovation', description: 'Cutting-edge drone technology, LiDAR, and photogrammetry for modern solutions.', icon: Camera },
    { title: 'Integrity', description: 'Transparent communication and ethical business practices you can count on.', icon: Shield },
    { title: 'Safety First', description: 'FAA Part 107 certified with strict safety protocols on every flight.', icon: Plane },
  ];

  const milestones = [
    { year: '2015', title: 'Brian Austin Photography', description: 'Brian Austin Photography launched, building a foundation in professional photography.' },
    { year: '2023', title: 'Peak Valley Aerials Founded', description: 'Peak Valley Aerials LLC established with a mission to deliver precision aerial data.' },
    { year: '2024', title: 'GIS Certificate & AR Launch', description: 'Earned Certificate in GIS and introduced augmented reality overlay services for construction teams.' },
    { year: '2025', title: '500+ Projects', description: 'Reached a major milestone serving construction, real estate, and engineering clients across Texas.' },
  ];

  const capabilities = [
    { icon: Camera, title: 'Aerial Photography', description: 'High-resolution drone imagery for marketing, documentation, and analysis.' },
    { icon: Globe, title: 'Photogrammetry', description: '2D orthomosaics and 3D models with survey-grade accuracy.' },
    { icon: Target, title: 'GIS Services', description: 'Professional mapping, spatial analysis, and CAD integration.' },
    { icon: Zap, title: 'AR Overlays', description: 'Augmented reality for construction progress visualization.' },
  ];

  return (
    <Layout transparentNav>
      <PageMeta title={pageData?.meta_title || "About Peak Valley Aerials - Our Story & Team"} description={pageData?.meta_description || "Learn about Peak Valley Aerials, Houston's trusted drone photography company. FAA Part 107 certified pilots specializing in construction, real estate & mapping."} />
      <HeroSection
        imageSrc={aboutHero}
        imageAlt="About Peak Valley Aerials"
        overlayClassName="bg-gradient-to-r from-black/80 via-black/40 to-transparent"
        mobileTopContent={
          <>
            <Badge className="bg-primary/90 text-primary-foreground">About Peak Valley Aerials</Badge>
            <h1 className="text-3xl font-bold text-foreground leading-tight">
              {pageData?.hero_heading || "Houston's Premier Drone & Aerial Data Company"}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {pageData?.hero_subheading || 'Empowering construction, engineering, and real estate teams with precision aerial data since 2018.'}
            </p>
          </>
        }
        mobileBottomContent={
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-full">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-medium text-foreground text-sm">Houston, Texas</span>
            </div>
            <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-full">
              <Shield className="w-4 h-4 text-primary" />
              <span className="font-medium text-foreground text-sm">FAA Part 107</span>
            </div>
            <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded-full">
              <Award className="w-4 h-4 text-primary" />
              <span className="font-medium text-foreground text-sm">Certificate in GIS</span>
            </div>
          </div>
        }
      >
        <div className="relative z-10 container mx-auto px-4 py-32">
          <div className="max-w-3xl 4xl:max-w-4xl">
            <Badge className="mb-6 bg-primary/90 text-primary-foreground animate-fade-in">About Peak Valley Aerials</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              {pageData?.hero_heading || "Houston's Premier Drone & Aerial Data Company"}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              {pageData?.hero_subheading || 'Empowering construction, engineering, and real estate teams with precision aerial data since 2018.'}
            </p>
            <div className="flex flex-wrap items-center gap-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="font-medium text-white">Houston, Texas</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Shield className="w-5 h-5 text-primary" />
                <span className="font-medium text-white">FAA Part 107 Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Award className="w-5 h-5 text-primary" />
                <span className="font-medium text-white">Certificate in GIS</span>
              </div>
            </div>
          </div>
        </div>
      </HeroSection>

      {/* Stats Bar */}
      <section className="py-8 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground">500+</div>
              <div className="text-primary-foreground/80 mt-1">Projects Completed</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground">6+</div>
              <div className="text-primary-foreground/80 mt-1">Years Experience</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground">100%</div>
              <div className="text-primary-foreground/80 mt-1">FAA Compliant</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground">$2M</div>
              <div className="text-primary-foreground/80 mt-1">Liability Coverage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement with Split Image */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <Badge className="mb-4">Our Mission</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {(pageData?.sections?.mission_heading || 'Precision Data That Drives Smarter Decisions').replace('Smarter Decisions', '')}<span className="text-primary">Smarter Decisions</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {pageData?.sections?.mission_body || 'At Peak Valley Aerials, we believe that accurate, timely aerial data is the foundation of successful projects. Our mission is to provide construction, engineering, and real estate professionals with the visual intelligence they need to reduce costs, stay on schedule, and showcase their work.'}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {pageData?.sections?.mission_body_2 || 'We combine cutting-edge drone technology with professional expertise in GIS, photogrammetry, and visual storytelling to deliver actionable insights that transform how our clients work.'}
              </p>
              <div className="grid grid-cols-2 gap-6">
                {capabilities.map((cap, index) => (
                  <div key={index} className="flex items-start gap-3 group">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <cap.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{cap.title}</h4>
                      <p className="text-sm text-muted-foreground">{cap.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={aboutMission1}
                  alt="Construction site aerial with crane"
                  className="rounded-2xl shadow-xl w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={aboutMission2}
                  alt="Downtown Houston skyline aerial view"
                  className="rounded-2xl shadow-xl w-full aspect-[3/4] object-cover mt-8 hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">Since 2015</div>
                <div className="text-primary-foreground/80">Brian Austin Photography → PVA</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Journey</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{pageData?.sections?.journey_heading || 'From Passion to Industry Leader'}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {pageData?.sections?.journey_subtitle || "What started as a passion for aerial photography has grown into a trusted partner for Texas's leading construction and engineering firms."}
            </p>
          </div>
          
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index} 
                  className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <Card className="inline-block hover:shadow-xl transition-shadow">
                      <CardContent className="p-6">
                        <div className="text-primary font-bold text-lg mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-bold text-foreground mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg z-10 flex-shrink-0" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src={teamBrian}
                alt="Brian Austin, Founder & CEO - drone pilot on rooftop with Houston skyline"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto aspect-[3/4] object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute -bottom-4 -right-4 md:right-auto md:-left-4 bg-muted p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Certificate in GIS</div>
                    <div className="text-sm text-muted-foreground">UCLA Extension</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <Badge className="mb-4">Meet the Founder</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Brian Austin</h2>
              <p className="text-xl text-primary font-medium mb-6">Founder & CEO</p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {pageData?.sections?.founder_bio || 'With over a decade of professional photography experience and a degree in Digital Photography, Brian founded Peak Valley Aerials to bridge the gap between stunning aerial visuals and actionable project data.'}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {pageData?.sections?.founder_bio_2 || 'His Certificate in GIS and FAA Part 107 certification enable him to deliver not just beautiful imagery, but precise, survey-grade data that construction and engineering teams rely on for critical decisions.'}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/50 p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">FAA Part 107</div>
                  <div className="text-sm text-muted-foreground">Certified Commercial Pilot</div>
                </div>
                <div className="bg-muted/50 p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">Certificate in GIS</div>
                  <div className="text-sm text-muted-foreground">UCLA Extension</div>
                </div>
                <div className="bg-muted/50 p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">Digital Photography</div>
                  <div className="text-sm text-muted-foreground">Professional Degree</div>
                </div>
                <div className="bg-muted/50 p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">10+ Years</div>
                  <div className="text-sm text-muted-foreground">Photography Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newest Crew Member */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-yellow-500/20 text-yellow-700 border-yellow-500/30">🚨 New Crew Alert</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                The Newest Payload Has Landed
              </h2>
              <p className="text-xl text-primary font-medium mb-6">Chief Mischievous Officer (CMO)</p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                After a successful 9-month "flight," our newest payload has officially touched down at Peak Valley Aerials HQ! Already rocking his safety vest on day one, though his site-leveling skills still need some work. 😄
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                As our newly appointed CMO, his current responsibilities include surprise 2 AM wake-up calls, random equipment inspections (mostly chewing), and ensuring no one on the team ever gets too comfortable. FAA certification pending… give him about 18 years.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/50 p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">Nap Certified</div>
                  <div className="text-sm text-muted-foreground">Can sleep anywhere, anytime</div>
                </div>
                <div className="bg-muted/50 p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">Safety Vest: Equipped</div>
                  <div className="text-sm text-muted-foreground">OSHA would be proud (almost)</div>
                </div>
                <div className="bg-muted/50 p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">Flight Hours: 0</div>
                  <div className="text-sm text-muted-foreground">But excellent at launches</div>
                </div>
                <div className="bg-muted/50 p-4 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-primary mb-2" />
                  <div className="font-semibold text-foreground">Speciality</div>
                  <div className="text-sm text-muted-foreground">Tactical distraction operations</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src={babyCmo}
                alt="Newest crew member in safety vest on drone landing pad"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto aspect-[3/4] object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">Welcome! 👶</div>
                <div className="text-sm text-primary-foreground/80">Crew Member #2</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Values Section with Large Icons */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">What Drives Us Every Day</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core values guide every project we take on and every relationship we build.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center group hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ImageMarqueeStrip seed={1} />

      {/* Certifications Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Certifications & Insurance</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Fully Licensed, Certified & Insured</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We maintain the highest industry standards to ensure safe, legal, and professional operations on every project.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <Card key={index} className="group hover:shadow-xl hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <cert.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-2">{cert.title}</h3>
                  <p className="text-muted-foreground text-sm">{cert.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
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
                
                <QuoteForm variant="compact" formSource="About Page" submitLabel="Get Your Free Quote" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
