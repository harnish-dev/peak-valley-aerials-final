import { ExternalLink, FolderOpen, Image, Video, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface DriveLinks {
  photos?: string;
  videos?: string;
  reports?: string;
  downloads?: string;
}

interface DriveLinksSectionProps {
  driveLinks: DriveLinks;
  title?: string;
}

const linkItems = [
  { key: 'photos' as const, label: 'Photos', icon: Image },
  { key: 'videos' as const, label: 'Videos', icon: Video },
  { key: 'reports' as const, label: 'Reports', icon: FileText },
  { key: 'downloads' as const, label: 'Downloads', icon: Download },
];

const DriveLinksSection = ({
  driveLinks,
  title = 'File Delivery',
}: DriveLinksSectionProps) => {
  const activeLinks = linkItems.filter((item) => driveLinks[item.key]);

  if (activeLinks.length === 0) return null;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          {title}
        </h2>
        <p className="text-muted-foreground mb-6">
          Access your project files via Google Drive
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeLinks.map((item) => (
            <Card
              key={item.key}
              className="border-border hover:border-primary/30 transition-colors group"
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground mb-1">
                      {item.label}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Google Drive folder
                    </p>
                    <Button variant="outline" size="sm" asChild className="gap-2">
                      <a
                        href={driveLinks[item.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FolderOpen className="w-4 h-4" />
                        Open
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DriveLinksSection;
