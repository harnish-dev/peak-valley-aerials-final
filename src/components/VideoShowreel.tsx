import { Play } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { isSafeEmbedUrl } from '@/lib/embedValidation';
import pvaAerial1 from '@/assets/pva-aerial-1.jpg';

interface VideoShowreelProps {
  youtubeId?: string;
  vimeoId?: string;
  title?: string;
  subtitle?: string;
}

const VideoShowreel = ({ 
  youtubeId = "dQw4w9WgXcQ", // Replace with actual showreel video ID
  vimeoId,
  title = "See Our Work in Action",
  subtitle = "Watch our professional drone footage capturing stunning aerial perspectives across Texas"
}: VideoShowreelProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract bare video ID from full URLs
  const extractYtId = (input: string): string => {
    try {
      const url = new URL(input);
      if (url.hostname.includes('youtube.com')) return url.searchParams.get('v') || url.pathname.split('/').pop() || input;
      if (url.hostname === 'youtu.be') return url.pathname.slice(1) || input;
    } catch { /* bare ID */ }
    return input;
  };

  const videoUrl = vimeoId 
    ? `https://player.vimeo.com/video/${encodeURIComponent(vimeoId)}?autoplay=1&muted=1`
    : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(extractYtId(youtubeId!))}?autoplay=1&rel=0&modestbranding=1`;

  const safeUrl = isSafeEmbedUrl(videoUrl) ? videoUrl : null;

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4">Showreel</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {subtitle}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-foreground/5">
            {!isPlaying ? (
              <>
                {/* Thumbnail placeholder - using gradient until real thumbnail */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-muted flex items-center justify-center">
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-30" 
                    style={{ backgroundImage: `url(${pvaAerial1})` }}
                  />
                </div>
                
                {/* Play button overlay */}
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center group cursor-pointer z-10"
                  aria-label="Play video"
                >
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <Play className="h-8 w-8 md:h-10 md:w-10 text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </button>

                {/* Video info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-sm font-medium">Peak Valley Aerials Showreel</p>
                  <p className="text-white/70 text-xs">2:30 • Drone Photography & Videography</p>
                </div>
              </>
            ) : safeUrl ? (
              <iframe
                src={safeUrl}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Peak Valley Aerials Showreel"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                Invalid or unsupported embed URL.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowreel;
