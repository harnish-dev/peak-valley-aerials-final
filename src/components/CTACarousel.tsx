import { useState, useEffect, useCallback } from 'react';
import cta1 from '@/assets/cta-1.jpg';
import cta2 from '@/assets/cta-2.jpg';
import cta3 from '@/assets/cta-3.jpg';
import cta4 from '@/assets/cta-4.png';
import cta5 from '@/assets/cta-5.jpg';

const CTACarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    { image: cta1, alt: "KRAT Huntsville industrial facility aerial" },
    { image: cta2, alt: "841 Yale commercial building photography" },
    { image: cta3, alt: "The Briar apartment complex twilight aerial" },
    { image: cta4, alt: "KRAT Huntsville orthomosaic map" },
    { image: cta5, alt: "Lovesac retail interior photography" },
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-primary-foreground/10">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-400 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      ))}
      
      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-110' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CTACarousel;
