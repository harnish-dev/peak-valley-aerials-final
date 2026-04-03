import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/integrations/supabase/client';
import projectPlaceholder from '@/assets/project-placeholder.jpg';

interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  category: string | null;
  location: string | null;
  date: string | null;
  cover_image: string | null;
  images: { url: string }[] | null;
  featured: boolean | null;
}

const ProjectGallery = () => {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('portfolio_projects')
        .select('*')
        .eq('published', true)
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(6);
      if (!error && data) setProjects(data as unknown as PortfolioProject[]);
      setLoading(false);
    };
    fetchProjects();
  }, []);

  const getCoverImage = (project: any) => {
    let url = project.cover_image;
    if (!url && Array.isArray(project.images) && project.images.length > 0) {
      url = project.images[0]?.url;
    }
    return url || projectPlaceholder;
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="overflow-hidden">
            <CardContent className="p-0">
              <Skeleton className="aspect-[16/10] w-full" />
              <div className="p-6 space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-16 w-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (projects.length === 0) return null;

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        {projects.map((project: any) => (
          <Link key={project._id || project.id} to={`/projects/${project.slug}`} className="group">
            <div className="relative overflow-hidden rounded-2xl bg-card shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src={getCoverImage(project)}
                  alt={`${project.title} - Peak Valley Aerials Project`}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => { e.currentTarget.src = projectPlaceholder; }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {project.category && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-background/20 backdrop-blur-sm text-sm font-medium rounded-full border border-border/30 text-primary-foreground">
                      {project.category}
                    </span>
                  </div>
                )}
                {project.featured && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary/90 text-primary-foreground">Featured</Badge>
                  </div>
                )}
              </div>
              <div className="p-6 bg-card">
                <h3 className="text-2xl font-bold mb-2 leading-tight text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  {project.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {project.location}
                    </span>
                  )}
                  {project.date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.date}
                    </span>
                  )}
                </div>
                {project.description && (
                  <p className="text-muted-foreground text-base leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                )}
                <div className="flex items-center justify-end mt-4">
                  <span className="text-primary font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    View Project <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectGallery;
