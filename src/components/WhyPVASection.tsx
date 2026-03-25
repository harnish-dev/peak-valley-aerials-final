import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { LucideIcon } from 'lucide-react';
import whyPva1 from '@/assets/why-pva-1.jpg';
import whyPva2 from '@/assets/why-pva-2.jpg';
import whyPva3 from '@/assets/why-pva-3.jpg';
import whyPva4 from '@/assets/why-pva-4.jpg';
import faaPart107 from '@/assets/faa-part107.png';

interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface WhyPVASectionProps {
  whyChooseUs: WhyChooseUsItem[];
}

const WhyPVASection = ({ whyChooseUs }: WhyPVASectionProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const carouselImages = [
    { src: whyPva1, alt: "Lutheran School aerial photography", contain: false },
    { src: whyPva2, alt: "Heights Preschool aerial view", contain: false },
    { src: whyPva3, alt: "Professional drone equipment on-site", contain: false },
    { src: whyPva4, alt: "Livingston DSM elevation mapping", contain: false },
    { src: faaPart107, alt: "FAA Part 107 Compliant", contain: true },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4">Why Peak Valley</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why Choose Peak Valley Aerials for Your Drone Photography Needs
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              When you partner with Peak Valley Aerials, you get more than stunning visuals. You get a dedicated team committed to capturing your vision from every angle.
            </p>
            <div className="space-y-6">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-base mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            {/* Auto-carousel with 3 images */}
            <div className="relative rounded-xl shadow-2xl overflow-hidden aspect-[4/3]">
              {carouselImages.map((image, index) => (
                <img
                  key={index}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  } ${image.contain ? 'object-contain p-6 bg-white' : 'object-cover'}`}
                />
              ))}
              {/* Carousel indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentImageIndex 
                        ? 'bg-white w-6' 
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
              <div className="text-4xl font-bold">500+</div>
              <div className="text-sm">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyPVASection;
