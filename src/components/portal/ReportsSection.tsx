import { FileText, Download, ExternalLink, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface ReportFile {
  name: string;
  type: 'progress' | 'analysis' | 'measurements' | 'custom';
  date?: string;
  version?: string;
  url: string;
  size: string;
  previewable?: boolean;
  description?: string;
}

interface ReportsSectionProps {
  reports?: ReportFile[];
  title?: string;
}

const getReportTypeBadge = (type: ReportFile['type']) => {
  const typeConfig = {
    progress: { label: 'Progress', className: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
    analysis: { label: 'Analysis', className: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
    measurements: { label: 'Measurements', className: 'bg-green-500/10 text-green-600 border-green-500/20' },
    custom: { label: 'Report', className: 'bg-orange-500/10 text-orange-600 border-orange-500/20' },
  };
  
  const config = typeConfig[type] || typeConfig.custom;
  
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
};

const ReportCard = ({ report }: { report: ReportFile }) => {
  const isPDF = report.name.toLowerCase().endsWith('.pdf');
  const canPreview = report.previewable !== false && isPDF;

  return (
    <Card className="border-border hover:border-primary/30 transition-colors">
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 rounded-lg bg-primary/10 shrink-0">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-semibold text-foreground truncate">
                  {report.name}
                </h4>
                {getReportTypeBadge(report.type)}
              </div>
              
              {report.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {report.description}
                </p>
              )}
              
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                {report.date && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {report.date}
                  </span>
                )}
                {report.version && (
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    v{report.version}
                  </span>
                )}
                <span>{report.size}</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 shrink-0">
            {canPreview && (
              <Button variant="outline" size="sm" asChild>
                <a 
                  href={report.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="hidden sm:inline">Preview</span>
                </a>
              </Button>
            )}
            <Button variant="default" size="sm" asChild>
              <a href={report.url} download className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ReportsSection = ({
  reports = [],
  title = "Reports & Documentation",
}: ReportsSectionProps) => {
  if (!reports || reports.length === 0) return null;

  // Group reports by type
  const groupedReports = reports.reduce((acc, report) => {
    if (!acc[report.type]) {
      acc[report.type] = [];
    }
    acc[report.type].push(report);
    return acc;
  }, {} as Record<string, ReportFile[]>);

  const typeOrder: ReportFile['type'][] = ['progress', 'analysis', 'measurements', 'custom'];
  const sortedTypes = typeOrder.filter(type => groupedReports[type]?.length > 0);

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            {title}
          </h2>
          <p className="text-muted-foreground mt-1">
            {reports.length} report{reports.length > 1 ? 's' : ''} available
          </p>
        </div>

        <div className="space-y-4">
          {sortedTypes.length > 1 ? (
            // Show grouped if multiple types
            sortedTypes.map(type => (
              <div key={type} className="space-y-3">
                {groupedReports[type].map((report, index) => (
                  <ReportCard key={`${type}-${index}`} report={report} />
                ))}
              </div>
            ))
          ) : (
            // Show flat list if single type
            reports.map((report, index) => (
              <ReportCard key={index} report={report} />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default ReportsSection;
