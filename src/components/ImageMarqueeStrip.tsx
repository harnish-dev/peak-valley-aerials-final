import { useMemo } from 'react';
import marquee1 from '@/assets/marquee-1.jpg';
import marquee2 from '@/assets/marquee-2.jpg';
import marquee4 from '@/assets/marquee-4.jpg';
import marquee5 from '@/assets/marquee-5.jpg';
import marquee6 from '@/assets/marquee-6.jpg';
import marquee7 from '@/assets/marquee-7.jpg';
import marquee8 from '@/assets/marquee-8.jpg';
import marquee9 from '@/assets/marquee-9.jpg';

const images = [
  { src: marquee1, alt: "CIVE Greenhouse aerial photography" },
  { src: marquee2, alt: "McCue apartment complex aerial" },
  { src: marquee4, alt: "Aerial landscape photography" },
  { src: marquee5, alt: "Greenhouse aerial close-up" },
  { src: marquee6, alt: "McCue complex aerial view" },
  { src: marquee7, alt: "Greenhouse project angle" },
  { src: marquee8, alt: "McCue banner aerial shot" },
  { src: marquee9, alt: "Lutheran Fields orthomosaic" },
];

// Seeded shuffle so each seed produces a consistent but unique order
const seededShuffle = (arr: typeof images, seed: number) => {
  const shuffled = [...arr];
  let s = seed;
  for (let i = shuffled.length - 1; i > 0; i--) {
    s = (s * 16807 + 0) % 2147483647;
    const j = s % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

interface ImageMarqueeStripProps {
  seed?: number;
}

const ImageMarqueeStrip = ({ seed = 0 }: ImageMarqueeStripProps) => {
  const shuffled = useMemo(() => seededShuffle(images, seed), [seed]);
  const allImages = [...shuffled, ...shuffled];

  return (
    <section className="bg-muted/30 py-10 overflow-hidden">
      <div 
        className="flex gap-4 animate-marquee-left"
        style={{ animationDuration: '32s' }}
      >
        {allImages.map((image, index) => (
          <div key={index} className="flex-shrink-0 w-[440px] h-72 rounded-xl overflow-hidden">
            <img 
              src={image.src} 
              alt={image.alt} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              loading="eager"
              decoding="async"
              fetchPriority="low"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImageMarqueeStrip;
