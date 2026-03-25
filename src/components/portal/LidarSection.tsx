import { Scan, Download, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DownloadFile } from './DownloadsSection';

interface LidarFile extends DownloadFile {
  format?: string;
}

interface LidarSectionProps {
  title?: string;
  enabled?: boolean;
  comingSoon?: boolean;
  files?: LidarFile[];
  viewerUrl?: string;
  description?: string;
}

const LidarSection = ({
  title = "LiDAR Data",
  enabled = true,
  comingSoon = true,
  files = [],
  viewerUrl,
  description,
}: LidarSectionProps) => {
  if (!enabled) return null;

  // Coming Soon State
  if (comingSoon) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              {title}
            </h2>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Sparkles className="w-3 h-3 mr-1" />
              Coming Soon
            </Badge>
          </div>

          <Card className="border-border overflow-hidden">
            <CardContent className="p-0">
              <div className="relative bg-gradient-to-br from-muted/50 via-muted/30 to-background p-8 md:p-12">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <pattern id="lidar-pattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="0.5" fill="currentColor" />
                    </pattern>
                    <rect x="0" y="0" width="100" height="100" fill="url(#lidar-pattern)" />
                  </svg>
                </div>

                <div className="relative text-center max-w-2xl mx-auto">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 mb-6">
                    <Scan className="w-10 h-10 text-primary" />
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                    LiDAR Point Cloud Data
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {description || 
                      "High-precision 3D point cloud data is coming soon for this project. LiDAR scanning provides millimeter-accurate measurements and detailed terrain modeling."}
                  </p>

                  <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-primary/60" />
                      Point Cloud (.LAS/.LAZ)
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-primary/60" />
                      3D Mesh Models
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-primary/60" />
                      Terrain Analysis
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  // Active State with Files/Viewer
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              {title}
            </h2>
            {description && (
              <p className="text-muted-foreground mt-1">{description}</p>
            )}
          </div>
          {viewerUrl && (
            <Button variant="outline" className="gap-2" asChild>
              <a href={viewerUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4" />
                Open 3D Viewer
              </a>
            </Button>
          )}
        </div>

        {/* LiDAR Files */}
        {files.length > 0 && (
          <Card className="border-border">
            <CardContent className="p-4 md:p-6">
              <div className="space-y-3">
                {files.map((file, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between py-3 px-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Scan className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {file.size}
                          {file.format && ` • ${file.format}`}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href={file.url} download className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Download</span>
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Embedded Viewer Placeholder */}
        {viewerUrl && (
          <div className="mt-6">
            <div className="aspect-video rounded-lg overflow-hidden border border-border bg-muted">
              <iframe
                src={viewerUrl}
                className="w-full h-full"
                title="LiDAR 3D Viewer"
                allow="fullscreen; xr-spatial-tracking"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default LidarSection;
