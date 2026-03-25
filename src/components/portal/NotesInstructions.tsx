import { Info, Monitor, MapPin, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface NotesInstructionsProps {
  coordinateSystem?: string;
  fileInstructions?: string;
  softwareRecommendations?: string[];
  additionalNotes?: string;
  title?: string;
}

const NotesInstructions = ({
  coordinateSystem,
  fileInstructions,
  softwareRecommendations = [],
  additionalNotes,
  title = "Notes & Instructions",
}: NotesInstructionsProps) => {
  const hasContent = coordinateSystem || fileInstructions || softwareRecommendations.length > 0 || additionalNotes;
  
  if (!hasContent) return null;

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
          {title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coordinateSystem && (
            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                  Coordinate System
                </CardTitle>
              </CardHeader>
              <CardContent>
                <code className="text-sm bg-muted px-3 py-2 rounded-lg block text-foreground">
                  {coordinateSystem}
                </code>
              </CardContent>
            </Card>
          )}
          
          {fileInstructions && (
            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="w-5 h-5 text-primary" />
                  How to Open Files
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  {fileInstructions}
                </p>
              </CardContent>
            </Card>
          )}
          
          {softwareRecommendations.length > 0 && (
            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Monitor className="w-5 h-5 text-primary" />
                  Recommended Software
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {softwareRecommendations.map((software, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {software}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
          
          {additionalNotes && (
            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Info className="w-5 h-5 text-primary" />
                  Additional Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  {additionalNotes}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};

export default NotesInstructions;
