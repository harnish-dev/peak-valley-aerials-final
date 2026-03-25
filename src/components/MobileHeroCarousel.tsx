import { useState, useEffect, useCallback } from 'react';
import marquee1 from '@/assets/marquee-1.jpg';
import marquee2 from '@/assets/marquee-2.jpg';
import marquee4 from '@/assets/marquee-4.jpg';
import marquee6 from '@/assets/marquee-6.jpg';
import marquee8 from '@/assets/marquee-8.jpg';
import marquee9 from '@/assets/marquee-9.jpg';

const images = [
  { src: marquee1, alt: "CIVE Greenhouse aerial photography" },
  { src: marquee2, alt: "McCue apartment complex aerial" },
  { src: marquee4, alt: "Aerial landscape photography" },
  { src: marquee6, alt: "McCue complex aerial view" },
  { src: marquee8, alt: "McCue banner aerial shot" },
  { src: marquee9, alt: "Lutheran Fields orthomosaic" },
];

const MobileHeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative aspect-[16/9] rounded-xl overflow-hidden">
        {images.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
              index === current ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      {/* Dot indicators */}
      <div className="flex justify-center gap-1.5 py-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`rounded-full transition-all duration-300 ${
              index === current
                ? 'w-5 h-2 bg-primary'
                : 'w-2 h-2 bg-muted-foreground/30'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default MobileHeroCarousel;
