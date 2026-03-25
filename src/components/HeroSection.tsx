import { useState, useEffect, ReactNode } from 'react';

interface HeroSectionProps {
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
  /** Content rendered ABOVE the hero image on mobile (badge, title, description) */
  mobileTopContent?: ReactNode;
  /** Content rendered BELOW the hero image on mobile (CTA buttons, stats) */
  mobileBottomContent?: ReactNode;
  className?: string;
  overlayClassName?: string;
  minHeight?: string;
}

const HeroSection = ({
  imageSrc,
  imageAlt,
  children,
  mobileTopContent,
  mobileBottomContent,
  className = '',
  overlayClassName = 'bg-gradient-to-r from-black/80 via-black/50 to-transparent',
  minHeight = 'min-h-[70vh]',
}: HeroSectionProps) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = imageSrc;
    if (img.complete) {
      setLoaded(true);
    } else {
      img.onload = () => setLoaded(true);
    }
  }, [imageSrc]);

  const hasMobileSlots = mobileTopContent || mobileBottomContent;

  return (
    <>
      {/* Mobile: text → image → CTA stacked layout */}
      <section className={`md:hidden ${className}`}>
        {hasMobileSlots ? (
          <div className="bg-background px-4 pt-20 pb-8 flex flex-col items-center text-center space-y-6">
            {mobileTopContent}
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
              <img
                src={imageSrc}
                alt={imageAlt}
                className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            {mobileBottomContent}
          </div>
        ) : (
          /* Fallback: image block then children below */
          <>
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={imageSrc}
                alt={imageAlt}
                className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="bg-background px-4 py-8 [&_.text-white]:text-foreground [&_.text-white\/90]:text-muted-foreground [&_.text-white\/80]:text-muted-foreground [&_.text-background]:text-foreground [&_.text-background\/80]:text-muted-foreground [&_.border-background]:border-border [&_.bg-background\/10]:bg-muted [&_.bg-white\/10]:bg-muted">
              {children}
            </div>
          </>
        )}
      </section>

      {/* Desktop: full background overlay */}
      <section
        className={`hidden md:flex relative ${minHeight} items-center overflow-hidden transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      >
        <div className="absolute inset-0">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
          <div className={`absolute inset-0 ${overlayClassName}`} />
        </div>
        {children}
      </section>
    </>
  );
};

export default HeroSection;
