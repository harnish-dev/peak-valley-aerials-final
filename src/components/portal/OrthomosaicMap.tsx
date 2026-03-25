import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Maximize2, Minimize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface OrthomosaicMapProps {
  tileUrl: string;
  center: [number, number];
  zoom?: number;
  maxZoom?: number;
  minZoom?: number;
  bounds?: [[number, number], [number, number]];
  title?: string;
  showBaseMap?: boolean;
  baseMapUrl?: string;
}

// Component to fit bounds when provided
const FitBounds = ({ bounds }: { bounds?: [[number, number], [number, number]] }) => {
  const map = useMap();
  
  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds);
    }
  }, [map, bounds]);

  return null;
};

const OrthomosaicMap = ({
  tileUrl,
  center,
  zoom = 16,
  maxZoom = 22,
  minZoom = 10,
  bounds,
  title = "Orthomosaic Viewer",
  showBaseMap = true,
  baseMapUrl = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
}: OrthomosaicMapProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
          {title}
        </h2>
        <div 
          ref={containerRef}
          className={`relative w-full rounded-xl overflow-hidden shadow-lg border border-border ${
            isFullscreen ? 'h-screen' : 'h-[500px] md:h-[600px]'
          }`}
        >
          {/* Fullscreen Toggle Button */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-4 right-4 z-[1000] bg-background/90 hover:bg-background shadow-md"
            onClick={toggleFullscreen}
          >
            {isFullscreen ? (
              <Minimize2 className="w-5 h-5" />
            ) : (
              <Maximize2 className="w-5 h-5" />
            )}
          </Button>

          <MapContainer
            center={center}
            zoom={zoom}
            minZoom={minZoom}
            maxZoom={maxZoom}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
          >
            {/* Base map layer */}
            {showBaseMap && (
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url={baseMapUrl}
                maxZoom={19}
              />
            )}
            
            {/* Orthomosaic tile layer */}
            <TileLayer
              url={tileUrl}
              maxZoom={maxZoom}
              minZoom={minZoom}
              tms={false}
              opacity={1}
            />
            
            {/* Fit to bounds if provided */}
            <FitBounds bounds={bounds} />
          </MapContainer>
        </div>
        <p className="text-sm text-muted-foreground mt-2 text-center">
          Use scroll to zoom • Drag to pan • Double-click to zoom in • Click fullscreen for expanded view
        </p>
      </div>
    </section>
  );
};

export default OrthomosaicMap;
