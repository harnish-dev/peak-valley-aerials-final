import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Calendar, Building2, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PortalHeroProps {
  title: string;
  projectType?: string;
  description?: string;
  client?: string;
  date?: string;
  location?: string;
  images: string[];
  autoPlayInterval?: number;
}

const PortalHero = ({
  title,
  projectType,
  description,
  client,
  date,
  location,
  images,
  autoPlayInterval = 5000,
}: PortalHeroProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [images.length, autoPlayInterval]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section>
      {/* Image Carousel - landscape friendly */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden">
        {images.map((image, index) => {
          const isCurrent = index === currentIndex;
          const isAdjacent = Math.abs(index - currentIndex) <= 1 ||
            (currentIndex === 0 && index === images.length - 1) ||
            (currentIndex === images.length - 1 && index === 0);
          if (!isCurrent && !isAdjacent) return (
            <div key={index} className="absolute inset-0 opacity-0" />
          );
          return (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                isCurrent ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`${title} - Image ${index + 1}`}
                className="w-full h-full object-cover"
                loading={isCurrent ? 'eager' : 'lazy'}
                decoding={isCurrent ? 'sync' : 'async'}
                fetchPriority={isCurrent ? 'high' : 'low'}
              />
            </div>
          );
        })}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full w-12 h-12"
              onClick={goToPrevious}
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full w-12 h-12"
              onClick={goToNext}
            >
              <ChevronRight className="w-6 h-6" />
            </Button>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-white w-6'
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Description & Meta below hero image */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              {projectType && (
                <Badge variant="secondary" className="bg-primary/90 text-primary-foreground border-none">
                  <Tag className="w-3 h-3 mr-1" />
                  {projectType}
                </Badge>
              )}
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">
              {title}
            </h1>
            
            {description && (
              <p className="text-lg text-muted-foreground mb-4 max-w-2xl">
                {description}
              </p>
            )}
            
            <div className="flex flex-wrap gap-4 text-muted-foreground">
              {client && (
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  <span>{client}</span>
                </div>
              )}
              {location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{location}</span>
                </div>
              )}
              {date && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>{date}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortalHero;
