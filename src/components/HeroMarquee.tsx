import marquee1 from '@/assets/marquee-1.jpg';
import marquee2 from '@/assets/marquee-2.jpg';
import marquee3 from '@/assets/marquee-3.jpg';
import marquee4 from '@/assets/marquee-4.jpg';
import marquee5 from '@/assets/marquee-5.jpg';
import marquee6 from '@/assets/marquee-6.jpg';
import marquee7 from '@/assets/marquee-7.jpg';
import marquee8 from '@/assets/marquee-8.jpg';
import marquee9 from '@/assets/marquee-9.jpg';
import marquee10 from '@/assets/marquee-10.jpg';
import marquee11 from '@/assets/marquee-11.jpg';
import marquee12 from '@/assets/marquee-12.jpg';
import marquee13 from '@/assets/marquee-13.jpg';
import marquee14 from '@/assets/marquee-14.jpg';
import marquee15 from '@/assets/marquee-15.jpg';
import marquee16 from '@/assets/marquee-16.jpg';

interface MarqueeImage {
  src: string;
  alt: string;
}

// Row 1: Aerial, Construction & Commercial
const row1Images: MarqueeImage[] = [
  { src: marquee1, alt: "CIVE Greenhouse apartment complex aerial" },
  { src: marquee2, alt: "McCue apartment complex aerial photography" },
  { src: marquee3, alt: "Claypoole residential aerial" },
  { src: marquee10, alt: "Claypoole Heights orthomosaic" },
  { src: marquee11, alt: "Heights preschool aerial" },
  { src: marquee14, alt: "CIVE Greenhouse apartment complex with parking" },
  { src: marquee4, alt: "Aerial landscape photography" },
  { src: marquee7, alt: "CIVE Greenhouse aerial angle" },
];

// Row 2: Mapping, Residential & Mixed
const row2Images: MarqueeImage[] = [
  { src: marquee9, alt: "Lutheran Fields orthomosaic map" },
  { src: marquee5, alt: "CIVE Greenhouse aerial close-up" },
  { src: marquee6, alt: "McCue complex aerial view" },
  { src: marquee8, alt: "McCue apartment banner aerial shot" },
  { src: marquee12, alt: "CIVE commercial building aerial" },
  { src: marquee13, alt: "Commercial site aerial" },
  { src: marquee15, alt: "Commercial retail strip aerial" },
  { src: marquee16, alt: "Rooftop pool aerial view" },
];

const MarqueeRow = ({
  images,
  direction = 'left',
  duration = 30
}: {
  images: MarqueeImage[];
  direction?: 'left' | 'right';
  duration?: number;
}) => {
  const duplicatedImages = [...images, ...images];

  return (
    <div className="relative overflow-hidden py-2">
      <div
        className={`flex gap-4 ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}
        style={{
          animationDuration: `${duration}s`,
          width: 'max-content',
          willChange: 'transform'
        }}
      >
        {duplicatedImages.map((img, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[380px] md:w-[480px] h-[250px] md:h-[320px] rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="eager"
              decoding="async"
              fetchPriority={index < images.length ? "high" : "low"}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const HeroMarquee = () => {
  return (
    <div
      className="relative mt-12 md:mt-16 w-screen left-1/2 -translate-x-1/2"
      aria-label="Gallery of drone and aerial photography projects"
      role="region"
    >
      {/* Left gradient fade overlay */}
      <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-background via-background/60 to-transparent z-10 pointer-events-none" />

      {/* Right gradient fade overlay */}
      <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-background via-background/60 to-transparent z-10 pointer-events-none" />

      {/* Marquee rows */}
      <div className="space-y-4 overflow-hidden">
        <MarqueeRow images={row1Images} direction="left" duration={60} />
        <MarqueeRow images={row2Images} direction="right" duration={60} />
      </div>
    </div>
  );
};

export default HeroMarquee;
