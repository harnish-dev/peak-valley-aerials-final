import PageMeta from '@/components/PageMeta';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Filter, ArrowRight, Camera, Images, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Layout from '@/components/Layout';
import TestimonialSection from '@/components/TestimonialSection';
import ImageMarqueeStrip from '@/components/ImageMarqueeStrip';
import { supabase } from '@/integrations/supabase/client';

import aerialHero from '@/assets/aerial-hero.jpg';
import ctaBg from '@/assets/cta-1.jpg';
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

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('portfolio_projects')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });
      if (!error && data) setProjects(data as unknown as PortfolioProject[]);
      setLoading(false);
    };
    fetchProjects();
  }, []);

  const categories = ['All Projects', ...new Set(projects.map((p: any) => p.category).filter(Boolean) as string[])];
  const filteredProjects = activeFilter === 'All Projects' ? projects : projects.filter((p: any) => p.category === activeFilter);
  const featuredProjects = filteredProjects.filter((p: any) => p.featured);
  const regularProjects = filteredProjects.filter((p: any) => !p.featured);

  const getCategoryCount = (category: string) => {
    if (category === 'All Projects') return projects.length;
    return projects.filter((p: any) => p.category === category).length;
  };

  const getCoverImage = (project: any) => {
    let url = project.cover_image;
    if (!url && Array.isArray(project.images) && project.images.length > 0) {
      url = project.images[0]?.url;
    }
    return url || projectPlaceholder;
  };

  const getImageCount = (project: any) => {
    let count = 0;
    if (project.cover_image) count++;
    if (Array.isArray(project.images)) count += project.images.length;
    return count;
  };

  const getSlug = (project: any) => project.slug;

  return (
    <Layout>
      <PageMeta title="Our Projects - Drone Photography & Mapping Portfolio" description="Explore Peak Valley Aerials' portfolio of drone photography, construction documentation, photogrammetry, and aerial mapping projects across Texas." />
      {/* Hero Section - Mobile: stacked | Desktop: overlay */}
      <section className="relative overflow-hidden">
        {/* Mobile */}
        <div className="md:hidden">
          <div className="relative aspect-[16/9]">
            <img src={aerialHero} alt="Aerial drone photography portfolio" className="w-full h-full object-cover" />
          </div>
          <div className="bg-background px-4 py-8">
            <Badge className="mb-4 bg-primary/90 text-white border-primary">Our Portfolio</Badge>
            <h1 className="text-3xl font-bold text-foreground mb-4 leading-tight">
              Aerial Photography & Drone Services Across Texas
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              Explore our collection of stunning aerial photography, photogrammetry, and mapping projects for construction, real estate, and infrastructure clients.
            </p>
            <div className="flex flex-wrap gap-4 text-muted-foreground text-sm">
              <div className="flex items-center gap-2"><Camera className="w-4 h-4 text-primary" /><span className="font-semibold">500+ Projects</span></div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /><span className="font-semibold">50+ Cities</span></div>
              <div className="flex items-center gap-2"><Images className="w-4 h-4 text-primary" /><span className="font-semibold">10,000+ Photos</span></div>
            </div>
          </div>
        </div>
        {/* Desktop */}
        <div className="hidden md:flex relative min-h-[60vh] items-center">
          <img src={aerialHero} alt="Aerial drone photography portfolio" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
          <div className="container mx-auto px-4 relative z-10 py-20">
            <div className="max-w-3xl 3xl:max-w-4xl 4xl:max-w-5xl">
              <Badge className="mb-6 bg-primary/90 text-white border-primary">Our Portfolio</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Aerial Photography & Drone Services Across Texas
              </h1>
              <p className="text-xl text-white/90 leading-relaxed mb-8 max-w-2xl">
                Explore our collection of stunning aerial photography, photogrammetry, and mapping projects for construction, real estate, and infrastructure clients.
              </p>
              <div className="flex flex-wrap gap-6 text-white/80">
                <div className="flex items-center gap-2"><Camera className="w-5 h-5 text-primary" /><span className="font-semibold">500+ Projects</span></div>
                <div className="flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" /><span className="font-semibold">50+ Cities</span></div>
                <div className="flex items-center gap-2"><Images className="w-5 h-5 text-primary" /><span className="font-semibold">10,000+ Photos Delivered</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4 text-foreground">Browse by Category</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Filter projects by category to explore our drone photography and mapping work</p>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  variant={activeFilter === category ? "default" : "outline"}
                  size="lg"
                  className={`transition-all duration-300 ${activeFilter === category ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25' : 'hover:bg-primary/10'}`}
                >
                  <Filter className="w-4 h-4 mr-2" />{category}
                  <Badge variant="secondary" className="ml-2 text-xs">{getCategoryCount(category)}</Badge>
                </Button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3,4,5,6].map(i => (
                <Card key={i} className="overflow-hidden"><CardContent className="p-0">
                  <Skeleton className="aspect-[4/3] w-full" />
                  <div className="p-6 space-y-3"><Skeleton className="h-6 w-3/4" /><Skeleton className="h-4 w-1/2" /><Skeleton className="h-16 w-full" /></div>
                </CardContent></Card>
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Camera className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">No projects found in this category.</p>
              <p className="text-sm mt-2">Try selecting a different category above.</p>
            </div>
          ) : (
            <>
              {featuredProjects.length > 0 && (
                <div className="mb-12">
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-6">Featured Projects</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {featuredProjects.map((project: any) => (
                      <Link key={project._id || project.id} to={`/projects/${getSlug(project)}`} className="group">
                        <Card className="border-0 shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
                          <CardContent className="p-0">
                            <div className="relative aspect-[16/10] overflow-hidden">
                              <img src={getCoverImage(project)} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent hidden md:block" />
                              <Badge className="absolute top-4 left-4 bg-primary text-white">Featured</Badge>
                              {getImageCount(project) > 1 && (
                                <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                                  <Images className="w-3 h-3" />{getImageCount(project)} photos
                                </div>
                              )}
                              {/* Desktop overlay text */}
                              <div className="absolute bottom-0 left-0 right-0 p-6 hidden md:block">
                                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                                <div className="flex items-center gap-4 text-white/80 text-sm">
                                  {project.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{project.location}</span>}
                                  {project.date && <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{project.date}</span>}
                                </div>
                              </div>
                            </div>
                            {/* Mobile: title/meta below image */}
                            <div className="p-4 md:hidden">
                              <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                              <div className="flex items-center gap-4 text-muted-foreground text-sm">
                                {project.location && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{project.location}</span>}
                                {project.date && <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{project.date}</span>}
                              </div>
                            </div>
                            <div className="p-6">
                              {project.description && <p className="text-muted-foreground leading-relaxed text-sm mb-4 line-clamp-2">{project.description}</p>}
                              <div className="flex items-center justify-between">
                                <div className="flex flex-wrap gap-1.5">
                                  {project.category && <Badge variant="secondary">{project.category}</Badge>}
                                  {Array.isArray(project.tags) && (project.tags as string[]).slice(0, 3).map((tag: string, i: number) => (
                                    <Badge key={i} variant="outline" className="text-xs">{tag}</Badge>
                                  ))}
                                </div>
                                <span className="text-primary font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                                  View <ArrowRight className="w-4 h-4" />
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {regularProjects.length > 0 && (
                <div>
                  {featuredProjects.length > 0 && (
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">All Projects</h3>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 gap-6">
                    {regularProjects.map((project: any) => (
                      <Link key={project._id || project.id} to={`/projects/${getSlug(project)}`} className="group">
                        <Card className="border-0 shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full">
                          <CardContent className="p-0 flex flex-col h-full">
                            <div className="relative aspect-[4/3] overflow-hidden">
                              <img src={getCoverImage(project)} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                              {getImageCount(project) > 1 && (
                                <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                                  <Images className="w-3 h-3" />{getImageCount(project)}
                                </div>
                              )}
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                              <div className="flex items-center gap-3 mb-2 text-xs text-muted-foreground">
                                {project.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{project.location}</span>}
                                {project.date && <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{project.date}</span>}
                              </div>
                              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                              {project.description && <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-2 flex-1">{project.description}</p>}
                              <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/50">
                                <div className="flex flex-wrap gap-1">
                                  {project.category && <Badge variant="secondary" className="text-xs">{project.category}</Badge>}
                                </div>
                                <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                  View <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <ImageMarqueeStrip seed={5} />

      {/* Stats Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Track Record</h2>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">Trusted by construction companies, real estate developers, and infrastructure projects across Texas</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center"><div className="text-4xl font-bold mb-2">500+</div><div className="text-primary-foreground/80">Projects Completed</div></div>
            <div className="text-center"><div className="text-4xl font-bold mb-2">6+</div><div className="text-primary-foreground/80">Years Experience</div></div>
            <div className="text-center"><div className="text-4xl font-bold mb-2">50+</div><div className="text-primary-foreground/80">Cities Served</div></div>
            <div className="text-center"><div className="text-4xl font-bold mb-2">100%</div><div className="text-primary-foreground/80">FAA Compliant</div></div>
          </div>
        </div>
      </section>

      <TestimonialSection />

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <img src={ctaBg} alt="" className="absolute inset-0 w-full h-full object-cover" aria-hidden="true" />
        <div className="absolute inset-0 bg-black/75" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-4 text-white drop-shadow-lg">Start Your Next Project</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto drop-shadow-md">Ready to capture your project from above? Contact us for a free consultation and quote.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild><Link to="/contact">Request a Quote <ArrowRight className="ml-2 w-5 h-5" /></Link></Button>
            <Button size="lg" variant="outline" className="border-white bg-white text-black hover:bg-white/90" asChild><a href="tel:2819616324"><Phone className="mr-2 w-5 h-5" />Call (281) 961-6324</a></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
