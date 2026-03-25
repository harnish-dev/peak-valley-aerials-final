import { isSafeEmbedUrl } from '@/lib/embedValidation';

interface VideoItem {
  platform: 'youtube' | 'vimeo';
  id: string;
  title?: string;
}

interface VideoEmbedProps {
  /** Legacy single-video props */
  youtubeId?: string;
  vimeoId?: string;
  /** New multi-video prop */
  videos?: VideoItem[];
  title?: string;
}

/** Extract a bare YouTube video ID from a full URL or return the input as-is */
const extractYouTubeId = (input: string): string => {
  try {
    const url = new URL(input);
    if (url.hostname.includes('youtube.com') || url.hostname.includes('youtube-nocookie.com')) {
      return url.searchParams.get('v') || url.pathname.split('/').pop() || input;
    }
    if (url.hostname === 'youtu.be') {
      return url.pathname.slice(1) || input;
    }
  } catch {
    // Not a URL — treat as bare ID
  }
  return input;
};

/** Extract a bare Vimeo video ID from a full URL or return the input as-is */
const extractVimeoId = (input: string): string => {
  try {
    const url = new URL(input);
    if (url.hostname.includes('vimeo.com')) {
      return url.pathname.split('/').filter(Boolean).pop() || input;
    }
  } catch {
    // Not a URL — treat as bare ID
  }
  return input;
};

const getEmbedUrl = (platform: 'youtube' | 'vimeo', rawId: string) => {
  if (platform === 'youtube') {
    const id = extractYouTubeId(rawId);
    return `https://www.youtube.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1`;
  }
  const id = extractVimeoId(rawId);
  return `https://player.vimeo.com/video/${encodeURIComponent(id)}`;
};

const SingleVideo = ({ video }: { video: VideoItem }) => {
  const embedUrl = getEmbedUrl(video.platform, video.id);
  if (!isSafeEmbedUrl(embedUrl)) return null;

  return (
    <div>
      {video.title && (
        <h3 className="text-lg font-semibold text-foreground mb-3">{video.title}</h3>
      )}
      <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg">
        <iframe
          src={embedUrl}
          title={video.title || 'Project Video'}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};

const VideoEmbed = ({ youtubeId, vimeoId, videos, title = "Project Video" }: VideoEmbedProps) => {
  // Build video list: prefer explicit videos array, fall back to legacy single IDs
  const allVideos: VideoItem[] = videos && videos.length > 0
    ? videos
    : [
        ...(youtubeId ? [{ platform: 'youtube' as const, id: youtubeId }] : []),
        ...(vimeoId ? [{ platform: 'vimeo' as const, id: vimeoId }] : []),
      ];

  if (allVideos.length === 0) return null;

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
          {title}
        </h2>
        <div className="space-y-8">
          {allVideos.map((video, index) => (
            <SingleVideo key={index} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoEmbed;
