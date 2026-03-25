import PageMeta from '@/components/PageMeta';
import { useState } from 'react';
import QuoteForm from '@/components/QuoteForm';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Star, Shield, Award, Zap, Users, Camera, MessageSquare, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import { pvaImages } from '@/lib/pvaImages';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import { usePageContent } from '@/hooks/usePageContent';

const Contact = () => {
  const { data: pageData } = usePageContent('contact');

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: '(281) 961-6324',
      description: 'Monday - Friday, 7AM - 7PM'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: 'info@peakvalleyaerials.com',
      description: 'We respond within 24 hours'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Service Area',
      details: 'Houston, Texas',
      description: 'Serving all of Texas'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Business Hours',
      details: 'Mon - Fri: 7AM - 7PM',
      description: 'Weekend availability if needed'
    }
  ];

  const services = [
    'Aerial Photography & Videography',
    'Ground Photography & Videography',
    'Photogrammetry & 2D/3D Mapping',
    'GIS Services',
    'Augmented Reality Overlays',
    'LiDAR & Virtual Tours',
    'Construction Progress Documentation',
    'Real Estate Marketing',
    'Other'
  ];

  const timelines = [
    'Immediate (within 1 week)',
    'Short-term (1-2 weeks)',
    'Medium-term (2-4 weeks)',
    'Flexible / Ongoing project',
    'Planning phase'
  ];

  const stats = [
    { value: '500+', label: 'Projects Completed', icon: Camera },
    { value: '24hr', label: 'Response Time', icon: Clock },
    { value: '100%', label: 'Client Satisfaction', icon: Star },
    { value: '$2M', label: 'Liability Coverage', icon: Shield }
  ];

  const testimonials = [
    {
      quote: "Peak Valley Aerials is an exceptional partner for our commercial real estate projects. Brian's services extend beyond aerial photography & videography to include professional finish-out photography. Their high-quality images and videos have been instrumental in showcasing our properties.",
      author: "Aamir Chandio",
      role: "Commercial Real Estate",
      company: "",
      rating: 5,
    },
    {
      quote: "Brian is an absolute pro. His creativity, drone videography and photography are stunning. What really impressed me was his willingness to go the extra mile. He even brought and used a different gear setup to capture non-drone footage at our event.",
      author: "Michael Beach",
      role: "",
      company: "",
      rating: 5,
    },
    {
      quote: "Brian goes over and beyond the call of duty for his customers. We are very lucky to find him as a part of our team. If you want the best, please reach out to Brian and you will get 1st class service plus more.",
      author: "Chase Claypoole",
      role: "",
      company: "",
      rating: 5,
    }
  ];

  const faqs = [
    {
      question: "What areas do you serve?",
      answer: "We primarily serve the greater Houston metropolitan area, but we regularly travel throughout Texas including Dallas, Austin, San Antonio, and surrounding regions. Contact us for projects outside these areas."
    },
    {
      question: "How quickly can you schedule a flight?",
      answer: "For standard projects, we can typically schedule within 3-5 business days. For urgent needs, same-day or next-day scheduling may be available depending on weather conditions and current bookings."
    },
    {
      question: "What is your pricing structure?",
      answer: "Pricing varies based on project scope, location, deliverables required, and complexity. We provide free, detailed quotes after an initial consultation. Most projects range from $350-$2,500+."
    },
    {
      question: "Do you have all required FAA certifications?",
      answer: "Yes, all our pilots hold FAA Part 107 Remote Pilot Certificates and we maintain comprehensive liability insurance. We can provide certificates of insurance upon request."
    },
    {
      question: "What deliverables do you provide?",
      answer: "Depending on your service selection, deliverables may include high-resolution photos, 4K video, orthomosaic maps, 3D models, point clouds, GIS data layers, virtual tours, and detailed reports."
    },
    {
      question: "What happens if weather delays my project?",
      answer: "We monitor weather conditions closely and will reschedule at no additional cost if conditions are unsafe for flight. We always prioritize safety and data quality."
    }
  ];

  const whyChooseUs = [
    {
      title: 'Free Consultation',
      description: 'No-cost initial consultation with detailed project quote and timeline.',
      icon: MessageSquare
    },
    {
      title: '24-Hour Response',
      description: 'We respond to all inquiries within 24 hours with next steps.',
      icon: Zap
    },
    {
      title: 'FAA Certified & Insured',
      description: 'Part 107 certified pilots with $2M liability coverage.',
      icon: Shield
    },
    {
      title: 'GIS Expertise',
      description: 'Advanced geospatial analysis and mapping capabilities.',
      icon: Award
    },
    {
      title: 'Proven Track Record',
      description: '500+ projects for construction and real estate clients.',
      icon: CheckCircle
    },
    {
      title: 'Dedicated Support',
      description: 'Direct access to your project manager throughout.',
      icon: Users
    }
  ];

  return (
    <Layout transparentNav>
      <PageMeta title={pageData?.meta_title || "Contact Us - Get a Free Drone Photography Quote"} description={pageData?.meta_description || "Contact Peak Valley Aerials for a free quote on drone photography, photogrammetry, LiDAR scanning and more in Houston, TX. Call (281) 961-6324 or fill out our form."} />
      {/* Cinematic Hero Section */}
      <HeroSection
        imageSrc={pvaImages.hero.main}
        imageAlt="Aerial drone photography"
        minHeight="min-h-[60vh]"
        overlayClassName="bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40"
        mobileTopContent={
          <>
            <div className="inline-flex items-center gap-2 bg-primary px-4 py-2 rounded-full">
              <MessageSquare className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">Get Your Free Quote Today</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground leading-tight">
              {pageData?.hero_heading ? (
                <>{pageData.hero_heading}</>
              ) : (
                <>Let's Discuss Your<span className="block text-primary">Aerial Project</span></>
              )}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {pageData?.hero_subheading || 'Ready to capture your project from above? Our team is here to provide expert consultation and a detailed quote tailored to your needs.'}
            </p>
          </>
        }
        mobileBottomContent={
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <Phone className="mr-2 w-5 h-5" />
              (281) 961-6324
            </Button>
            <Button size="lg" variant="outline" className="w-full">
              <Mail className="mr-2 w-5 h-5" />
              info@peakvalleyaerials.com
            </Button>
          </div>
        }
      >
        <div className="relative z-10 container-custom py-32">
          <div className="max-w-3xl 4xl:max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-primary px-4 py-2 rounded-full mb-6">
              <MessageSquare className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">Get Your Free Quote Today</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-background mb-6 leading-tight">
              {pageData?.hero_heading ? (
                <>{pageData.hero_heading}</>
              ) : (
                <>Let's Discuss Your<span className="block text-primary">Aerial Project</span></>
              )}
            </h1>
            
            <p className="text-xl md:text-2xl text-background/80 leading-relaxed max-w-2xl mb-8">
              {pageData?.hero_subheading || 'Ready to capture your project from above? Our team is here to provide expert consultation and a detailed quote tailored to your needs.'}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Phone className="mr-2 w-5 h-5" />
                (281) 961-6324
              </Button>
              <Button size="lg" variant="outline" className="border-background bg-background/10 text-background hover:bg-background/20">
                <Mail className="mr-2 w-5 h-5" />
                info@peakvalleyaerials.com
              </Button>
            </div>
          </div>
        </div>
      </HeroSection>

      {/* Stats Bar */}
      <section className="bg-primary py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary-foreground/80" />
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{pageData?.sections?.get_in_touch_heading || 'Get In Touch'}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {pageData?.sections?.get_in_touch_subtitle || 'Multiple ways to reach our team - choose what works best for you'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-background">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-primary-foreground">{info.icon}</div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{info.title}</h3>
                  <div className="font-medium text-primary mb-1">{info.details}</div>
                  <p className="text-sm text-muted-foreground">{info.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <span className="text-primary font-semibold uppercase tracking-wide text-sm">Request a Quote</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">{pageData?.sections?.form_heading || 'Start Your Project'}</h2>
                <p className="text-muted-foreground text-lg">
                  {pageData?.sections?.form_subtitle || "Fill out the form below and we'll get back to you within 24 hours with a detailed quote for your drone photography or mapping project."}
                </p>
              </div>

              <QuoteForm variant="full" formSource="Contact Page" />
            </div>

            {/* Why Choose Us + Image */}
            <div className="space-y-8">
              {/* Featured Image */}
              <div className="relative rounded-2xl overflow-hidden h-64">
                <img 
                  src={pvaImages.aerial.constructionProgress} 
                  alt="Aerial construction documentation" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 text-background">
                    <Camera className="w-5 h-5" />
                    <span className="font-medium">Professional aerial documentation for every project</span>
                  </div>
                </div>
              </div>

              {/* Why Choose Us Grid */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Why Choose Peak Valley?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {whyChooseUs.map((feature, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Urgent Contact Card */}
              <Card className="bg-primary text-primary-foreground border-0">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-primary-foreground/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Need Immediate Assistance?</h3>
                      <p className="text-primary-foreground/80 mb-4">
                        Call us directly for urgent project needs or same-day scheduling.
                      </p>
                      <div className="text-2xl font-bold">(281) 961-6324</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold uppercase tracking-wide text-sm">Client Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">{pageData?.sections?.testimonials_heading || 'Trusted by Industry Leaders'}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {pageData?.sections?.testimonials_subtitle || 'See why construction and real estate professionals choose Peak Valley Aerials'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-background">
                <CardContent className="p-8">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold text-lg">{testimonial.author.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.author}</div>
                      {(testimonial.role || testimonial.company) && (
                        <div className="text-sm text-muted-foreground">
                          {[testimonial.role, testimonial.company].filter(Boolean).join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* FAQ Content */}
            <div>
              <span className="text-primary font-semibold uppercase tracking-wide text-sm">FAQ</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">{pageData?.sections?.faq_heading || 'Common Questions'}</h2>
              <p className="text-muted-foreground text-lg mb-8">
                {pageData?.sections?.faq_subtitle || 'Find answers to frequently asked questions about our services, pricing, and process.'}
              </p>

              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-b border-muted">
                    <AccordionTrigger className="text-left font-semibold hover:text-primary py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Image + CTA Card */}
            <div className="space-y-6 lg:sticky lg:top-32">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img 
                  src={pvaImages.photogrammetry.orthomosaic} 
                  alt="Photogrammetry mapping" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-primary/90 backdrop-blur-sm rounded-xl p-4 text-primary-foreground">
                    <div className="text-3xl font-bold mb-1">500+</div>
                    <div className="text-sm">Projects delivered on time</div>
                  </div>
                </div>
              </div>

              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-2">Have More Questions?</h3>
                  <p className="text-muted-foreground mb-4">
                    Our team is happy to discuss your specific project needs.
                  </p>
                  <Button className="w-full">
                    <Phone className="mr-2 w-4 h-4" />
                    Schedule a Call
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <ImageMarqueeStrip seed={2} />

      {/* Map Section */}
      <section className="h-[400px] relative group">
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

export default Contact;
