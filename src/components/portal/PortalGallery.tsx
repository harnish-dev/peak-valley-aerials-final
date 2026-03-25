import { useState, lazy, Suspense } from 'react';

// Lazy-load the lightbox (40KB+) — only fetched when user opens an image
const Lightbox = lazy(() => import('yet-another-react-lightbox'));

interface GalleryImage {
  src: string;
  caption?: string;
  category?: string;
}

interface PortalGalleryProps {
  images: GalleryImage[];
  title?: string;
  columns?: 2 | 3 | 4;
}

const PortalGallery = ({
  images,
  title = "Project Gallery",
  columns = 3,
}: PortalGalleryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [cssLoaded, setCssLoaded] = useState(false);

  // Get unique categories
  const categories = ['All', ...new Set(images.filter(img => img.category).map(img => img.category!))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All'
    ? images
    : images.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    if (!cssLoaded) {
      import('yet-another-react-lightbox/styles.css');
      setCssLoaded(true);
    }
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
          {title}
        </h2>

        {/* Category Filter */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Image Grid */}
        <div className={`grid ${gridCols[columns]} gap-4`}>
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer shadow-md hover:shadow-xl transition-shadow"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.caption || `Image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
                {image.caption && (
                  <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-sm font-medium">{image.caption}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox — lazy loaded */}
        {lightboxOpen && (
          <Suspense fallback={null}>
            <Lightbox
              open={lightboxOpen}
              close={() => setLightboxOpen(false)}
              index={lightboxIndex}
              slides={filteredImages.map((img) => ({
                src: img.src,
                alt: img.caption,
                title: img.caption,
              }))}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
};

export default PortalGallery;
