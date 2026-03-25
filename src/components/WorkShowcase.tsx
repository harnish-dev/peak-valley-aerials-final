import { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// New carousel images
import greenhouseDec2023 from '@/assets/carousel/greenhouse-dec2023.jpg';
import greenhouseFeb2024 from '@/assets/carousel/greenhouse-feb2024.jpg';
import livingstonMar2024 from '@/assets/carousel/livingston-mar2024.jpg';
import livingstonMay2024 from '@/assets/carousel/livingston-may2024.jpg';
import heightsPreschoolA from '@/assets/carousel/heights-preschool-a.jpg';
import heightsPreschoolB from '@/assets/carousel/heights-preschool-b.jpg';
import industrialComplex from '@/assets/carousel/industrial-complex.jpg';
import austinSkyline from '@/assets/carousel/austin-skyline.jpg';
import livingstonOrthomosaic from '@/assets/carousel/livingston-orthomosaic.jpg';
import poolAerial from '@/assets/carousel/pool-aerial.jpg';
import houstonNeighborhood from '@/assets/carousel/houston-neighborhood.jpg';
import printedHouse from '@/assets/carousel/3d-printed-house.jpg';
import civeBuilding from '@/assets/carousel/cive-building.jpg';
import briarTwilight from '@/assets/carousel/briar-twilight.jpg';
import galleriaRetail from '@/assets/carousel/galleria-retail.jpg';
import poolBirdseye from '@/assets/carousel/pool-birdseye.jpg';

const slides = [
  { src: austinSkyline, alt: "Downtown Austin aerial skyline" },
  { src: briarTwilight, alt: "The Briar apartment complex at twilight" },
  { src: galleriaRetail, alt: "Galleria area retail center aerial" },
  { src: poolBirdseye, alt: "Luxury pool bird's eye view" },
  { src: poolAerial, alt: "Resort pool amenity deck aerial" },
  { src: houstonNeighborhood, alt: "Houston Heights neighborhood aerial" },
  { src: greenhouseDec2023, alt: "Greenhouse construction December 2023" },
  { src: greenhouseFeb2024, alt: "Greenhouse construction February 2024" },
  { src: livingstonMar2024, alt: "Livingston industrial building March 2024" },
  { src: livingstonMay2024, alt: "Livingston aerial landscape May 2024" },
  { src: livingstonOrthomosaic, alt: "Livingston site orthomosaic mapping" },
  { src: industrialComplex, alt: "Industrial distribution complex aerial" },
  { src: heightsPreschoolA, alt: "Heights neighborhood preschool aerial" },
  { src: heightsPreschoolB, alt: "Preschool playground aerial view" },
  { src: printedHouse, alt: "3D printed house construction aerial" },
];

const WorkShowcase = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Auto-advance
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  // Reset timer on manual navigation
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      if (!isPaused) {
        timerRef.current = setInterval(() => {
          setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
      }
    }
  }, [current, isPaused]);

  return (
    <section
      className="relative w-full h-[60vh] md:h-screen overflow-hidden bg-foreground"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Images */}
      {slides.map((slide, index) => (
        <img
          key={index}
          src={slide.src}
          alt={slide.alt}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding={index === 0 ? 'sync' : 'async'}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30 pointer-events-none" />


      {/* Left arrow */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
        aria-label="Previous image"
      >
        <ArrowLeft className="h-6 w-6" />
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
        aria-label="Next image"
      >
        <ArrowRight className="h-6 w-6" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`rounded-full transition-all duration-300 ${
              index === current
                ? 'w-6 h-2.5 bg-white'
                : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute bottom-6 right-6 z-10 text-white/70 text-sm font-mono">
        {String(current + 1).padStart(2, '0')} / {slides.length}
      </div>
    </section>
  );
};

export default WorkShowcase;
