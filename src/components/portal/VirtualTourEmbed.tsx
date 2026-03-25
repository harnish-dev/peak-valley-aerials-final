import { isSafeEmbedUrl } from '@/lib/embedValidation';

interface VirtualTourEmbedProps {
  embedUrl: string;
  title?: string;
  height?: string;
}

const VirtualTourEmbed = ({
  embedUrl,
  title = "360° Virtual Tour",
  height = "600px",
}: VirtualTourEmbedProps) => {
  if (!embedUrl || !isSafeEmbedUrl(embedUrl)) {
    if (embedUrl) {
      console.warn('VirtualTourEmbed: blocked unsafe URL');
    }
    return embedUrl ? (
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          Invalid or unsupported embed URL.
        </div>
      </section>
    ) : null;
  }

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
          {title}
        </h2>
        <div 
          className="relative w-full rounded-xl overflow-hidden shadow-lg border border-border"
          style={{ height }}
        >
          <iframe
            src={embedUrl}
            title={title}
            className="absolute inset-0 w-full h-full"
            allowFullScreen
            allow="vr; xr; accelerometer; magnetometer; gyroscope"
            sandbox="allow-scripts allow-same-origin allow-presentation"
          />
        </div>
        <p className="text-sm text-muted-foreground mt-4 text-center">
          Click and drag to look around • Use hotspots to navigate between scenes
        </p>
      </div>
    </section>
  );
};

export default VirtualTourEmbed;
