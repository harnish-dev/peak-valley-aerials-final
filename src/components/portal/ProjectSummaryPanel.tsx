import { Calendar, MapPinned, Ruler, Crosshair, Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProjectSummaryPanelProps {
  captureDate?: string;
  areaCovered?: string;
  gsd?: string;
  coordinateSystem?: string;
  deliverables?: string[];
}

const ProjectSummaryPanel = ({
  captureDate,
  areaCovered,
  gsd,
  coordinateSystem,
  deliverables = [],
}: ProjectSummaryPanelProps) => {
  const summaryItems = [
    { icon: Calendar, label: 'Capture Date', value: captureDate },
    { icon: MapPinned, label: 'Area Covered', value: areaCovered },
    { icon: Ruler, label: 'Ground Sample Distance', value: gsd },
    { icon: Crosshair, label: 'Coordinate System', value: coordinateSystem },
  ].filter(item => item.value);

  if (summaryItems.length === 0 && deliverables.length === 0) {
    return null;
  }

  return (
    <section className="py-8 bg-muted/30">
      <div className="container mx-auto px-4">
        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {summaryItems.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {deliverables.length > 0 && (
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Package className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">Deliverables Included</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {deliverables.map((deliverable, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {deliverable}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ProjectSummaryPanel;
