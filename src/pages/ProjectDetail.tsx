import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowLeft, Tag, ArrowRight, Images, Phone, ChevronLeft, ChevronRight, X, Camera } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Layout from '@/components/Layout';
import TestimonialSection from '@/components/TestimonialSection';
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
  images: { url: string; name: string; size: number; category: string }[] | null;
  tags: string[] | null;
  featured: boolean | null;
}

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<PortfolioProject | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<PortfolioProject[]>([]);

  useEffect(() => {
    const fetchProject = async () => {
      if (!slug) return;
      const { data, error } = await supabase
        .from('portfolio_projects')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();
      if (!error && data) {
        const proj = data as unknown as PortfolioProject;
        setProject(proj);
        if (proj.category) {
          const { data: related } = await supabase
            .from('portfolio_projects')
            .select('*')
            .eq('published', true)
            .eq('category', proj.category)
            .neq('id', proj.id)
            .limit(3);
          if (related) setRelatedProjects(related as unknown as PortfolioProject[]);
        }
      }
      setLoading(false);
    };
    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <Layout>
        <div className="py-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <Skeleton className="h-8 w-48 mb-6" />
            <Skeleton className="aspect-[16/9] w-full rounded-xl mb-8" />
            <Skeleton className="h-10 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-8" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!project) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <div className="container mx-auto px-4">
            <Camera className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
            <h1 className="text-3xl font-bold mb-4 text-foreground">Project Not Found</h1>
            <p className="text-muted-foreground mb-8">The project you're looking for doesn't exist or has been removed.</p>
            <Button asChild><Link to="/projects">Back to Portfolio</Link></Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Build images array
  const allImages: string[] = [];
  if (project.cover_image) allImages.push(project.cover_image);
  if (Array.isArray(project.images)) {
    project.images.forEach((img: any) => {
      if (img.url && !allImages.includes(img.url)) allImages.push(img.url);
    });
  }

  const getCoverForRelated = (p: PortfolioProject) => {
    if (p.cover_image) return p.cover_image;
    if (Array.isArray(p.images) && p.images.length > 0) return p.images[0].url;
    return projectPlaceholder;
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImageIndex === null) return;
    if (direction === 'prev') {
      setSelectedImageIndex(selectedImageIndex > 0 ? selectedImageIndex - 1 : allImages.length - 1);
    } else {
      setSelectedImageIndex(selectedImageIndex < allImages.length - 1 ? selectedImageIndex + 1 : 0);
    }
  };

  const coverUrl = allImages[0] || projectPlaceholder;

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[450px] overflow-hidden">
        <img src={coverUrl} alt={project.title} className="w-full h-full object-cover" loading="eager" fetchPriority="high" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container mx-auto max-w-6xl">
            <Button variant="outline" size="sm" className="mb-6 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" asChild>
              <Link to="/projects"><ArrowLeft className="w-4 h-4 mr-2" />Back to Portfolio</Link>
            </Button>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{project.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              {project.location && (
                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <MapPin className="w-4 h-4" />{project.location}
                </span>
              )}
              {project.date && (
                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Calendar className="w-4 h-4" />{project.date}
                </span>
              )}
              {project.category && <Badge className="bg-primary/90 text-white border-0">{project.category}</Badge>}
              {allImages.length > 1 && (
                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Images className="w-4 h-4" />{allImages.length} photos
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {project.description && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">About This Project</h2>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-muted-foreground text-lg leading-relaxed whitespace-pre-line">{project.description}</p>
                  </div>
                </div>
              )}

              {allImages.length > 1 && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-foreground">Project Gallery</h2>
                    <span className="text-sm text-muted-foreground">{allImages.length} photos</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {allImages.map((url, i) => (
                      <div key={i} className="aspect-[4/3] overflow-hidden rounded-lg cursor-pointer group relative" onClick={() => setSelectedImageIndex(i)}>
                        <img src={url} alt={`${project.title} - Image ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-full p-2">
                            <Images className="w-5 h-5 text-foreground" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-muted/30 rounded-xl p-6 border border-border/50">
                  <h3 className="font-semibold text-foreground mb-4">Project Details</h3>
                  <div className="space-y-4">
                    {project.category && (<div><span className="text-xs text-muted-foreground uppercase tracking-wider">Category</span><p className="font-medium text-foreground">{project.category}</p></div>)}
                    {project.location && (<div><span className="text-xs text-muted-foreground uppercase tracking-wider">Location</span><p className="font-medium text-foreground flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" />{project.location}</p></div>)}
                    {project.date && (<div><span className="text-xs text-muted-foreground uppercase tracking-wider">Year</span><p className="font-medium text-foreground flex items-center gap-1.5"><Calendar className="w-4 h-4 text-primary" />{project.date}</p></div>)}
                    {allImages.length > 0 && (<div><span className="text-xs text-muted-foreground uppercase tracking-wider">Photos</span><p className="font-medium text-foreground flex items-center gap-1.5"><Images className="w-4 h-4 text-primary" />{allImages.length} images</p></div>)}
                  </div>
                </div>

                {Array.isArray(project.tags) && project.tags.length > 0 && (
                  <div className="bg-muted/30 rounded-xl p-6 border border-border/50">
                    <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2"><Tag className="w-4 h-4" />Services & Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <Badge key={i} variant="secondary" className="text-sm">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-primary rounded-xl p-6 text-primary-foreground">
                  <h3 className="font-bold text-lg mb-2">Need Similar Photography?</h3>
                  <p className="text-primary-foreground/80 text-sm mb-4">Get a free quote for your next drone photography project.</p>
                  <Button variant="secondary" className="w-full mb-2" asChild><Link to="/contact">Request a Quote</Link></Button>
                  <Button className="w-full bg-primary-foreground/10 border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20" asChild>
                    <a href="tel:2819616324"><Phone className="w-4 h-4 mr-2" />(281) 961-6324</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button onClick={() => setSelectedImageIndex(null)} className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 rounded-full p-2 z-10"><X className="w-6 h-6" /></button>
          <button onClick={() => navigateImage('prev')} className="absolute left-4 text-white/80 hover:text-white bg-white/10 rounded-full p-3 z-10"><ChevronLeft className="w-6 h-6" /></button>
          <button onClick={() => navigateImage('next')} className="absolute right-4 text-white/80 hover:text-white bg-white/10 rounded-full p-3 z-10"><ChevronRight className="w-6 h-6" /></button>
          <div className="max-w-[90vw] max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <img src={allImages[selectedImageIndex]} alt={`${project.title} - Image ${selectedImageIndex + 1}`} className="max-w-full max-h-[85vh] object-contain rounded-lg" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">{selectedImageIndex + 1} / {allImages.length}</div>
        </div>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rp) => (
                <Link key={rp.id} to={`/projects/${rp.slug}`} className="group">
                  <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={getCoverForRelated(rp)} alt={rp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{rp.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        {rp.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{rp.location}</span>}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <TestimonialSection />

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <img src={coverUrl} alt="Start your project" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-foreground/75" />
        <div className="relative container mx-auto px-4 text-center text-background">
          <h2 className="text-4xl font-bold mb-4">Start Your Next Project</h2>
          <p className="text-xl mb-8 text-background/90 max-w-2xl mx-auto">Ready to capture your project from above? Contact us for a free consultation and quote.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild><Link to="/contact">Request a Quote <ArrowRight className="ml-2 w-5 h-5" /></Link></Button>
            <Button size="lg" className="bg-background/10 border border-background/30 text-background hover:bg-background/20" asChild>
              <a href="tel:2819616324"><Phone className="mr-2 w-5 h-5" />Call (281) 961-6324</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;
