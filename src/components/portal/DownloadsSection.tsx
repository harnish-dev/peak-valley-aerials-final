import { Download, FileImage, FileArchive, FileText, File, FolderOpen, Share2, Clock, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useState } from 'react';
import { toast } from 'sonner';

export interface DownloadFile {
  name: string;
  size: string;
  url: string;
  type?: 'image' | 'archive' | 'document' | 'data';
}

interface DownloadsSectionProps {
  deliverables?: DownloadFile[];
  media?: DownloadFile[];
  reports?: DownloadFile[];
  title?: string;
  dataAccessDuration?: number | 'ongoing';
  shareableLink?: string;
}

const getFileIcon = (type?: string, filename?: string) => {
  if (type === 'image' || filename?.match(/\.(jpg|jpeg|png|tif|tiff)$/i)) {
    return FileImage;
  }
  if (type === 'archive' || filename?.match(/\.(zip|rar|7z|laz|las)$/i)) {
    return FileArchive;
  }
  if (type === 'document' || filename?.match(/\.(pdf|doc|docx)$/i)) {
    return FileText;
  }
  return File;
};

const DownloadItem = ({ file }: { file: DownloadFile }) => {
  const Icon = getFileIcon(file.type, file.name);
  
  return (
    <div className="flex items-center justify-between py-3 px-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5 text-primary" />
        <div>
          <p className="font-medium text-foreground text-sm">{file.name}</p>
          <p className="text-xs text-muted-foreground">{file.size}</p>
        </div>
      </div>
      <Button variant="outline" size="sm" asChild>
        <a href={file.url} download className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Download</span>
        </a>
      </Button>
    </div>
  );
};

const DownloadCategory = ({ 
  title, 
  files, 
  icon: Icon,
  defaultOpen = false 
}: { 
  title: string; 
  files: DownloadFile[]; 
  icon: React.ElementType;
  defaultOpen?: boolean;
}) => {
  if (!files || files.length === 0) return null;
  
  return (
    <AccordionItem value={title} className="border-border">
      <AccordionTrigger className="hover:no-underline px-4 py-3 bg-card rounded-lg hover:bg-muted/30">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <p className="font-semibold text-foreground">{title}</p>
            <p className="text-sm text-muted-foreground">{files.length} file{files.length > 1 ? 's' : ''}</p>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pt-4 pb-2">
        <div className="space-y-2">
          {files.map((file, index) => (
            <DownloadItem key={index} file={file} />
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

const DownloadsSection = ({
  deliverables = [],
  media = [],
  reports = [],
  title = "Project Downloads",
  dataAccessDuration = 'ongoing',
  shareableLink,
}: DownloadsSectionProps) => {
  const [copied, setCopied] = useState(false);
  const hasDownloads = deliverables.length > 0 || media.length > 0 || reports.length > 0;
  
  if (!hasDownloads) return null;

  const totalFiles = deliverables.length + media.length + reports.length;
  
  // Calculate total size for ZIP
  const calculateTotalSize = () => {
    const allFiles = [...deliverables, ...media, ...reports];
    let totalGB = 0;
    allFiles.forEach(file => {
      const sizeStr = file.size.toLowerCase();
      if (sizeStr.includes('gb')) {
        totalGB += parseFloat(sizeStr);
      } else if (sizeStr.includes('mb')) {
        totalGB += parseFloat(sizeStr) / 1024;
      } else if (sizeStr.includes('kb')) {
        totalGB += parseFloat(sizeStr) / (1024 * 1024);
      }
    });
    return totalGB > 1 ? `${totalGB.toFixed(1)} GB` : `${(totalGB * 1024).toFixed(0)} MB`;
  };

  const handleCopyLink = () => {
    const link = shareableLink || window.location.href;
    navigator.clipboard.writeText(link);
    setCopied(true);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadAll = () => {
    toast.info('Preparing ZIP download...', { description: 'Your download will start shortly.' });
    // In production, this would trigger a server-side ZIP generation
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        {/* Header with actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              {title}
            </h2>
            <p className="text-muted-foreground mt-1">
              {totalFiles} file{totalFiles > 1 ? 's' : ''} available for download
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="gap-2" onClick={handleCopyLink}>
              {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Share Link'}
            </Button>
            <Button variant="default" className="gap-2" onClick={handleDownloadAll}>
              <Download className="w-4 h-4" />
              Download All ({calculateTotalSize()})
            </Button>
          </div>
        </div>

        {/* Data Access Notice */}
        <div className="flex items-center gap-2 p-3 bg-primary/10 border border-primary/20 rounded-lg mb-6">
          <Clock className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Data Access:</span>{' '}
            {dataAccessDuration === 'ongoing' 
              ? 'Your project files are available indefinitely.' 
              : `Files available for ${dataAccessDuration} days from capture date. Contact us for extended access.`}
          </p>
        </div>
        
        <Card className="border-border">
          <CardContent className="p-4 md:p-6">
            <Accordion type="multiple" defaultValue={["Processed Deliverables"]} className="space-y-3">
              <DownloadCategory 
                title="Processed Deliverables" 
                files={deliverables} 
                icon={FolderOpen}
                defaultOpen 
              />
              <DownloadCategory 
                title="Media Files" 
                files={media} 
                icon={FileImage}
              />
              <DownloadCategory 
                title="Reports & Documents" 
                files={reports} 
                icon={FileText}
              />
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default DownloadsSection;
