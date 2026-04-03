import PageMeta from '@/components/PageMeta';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Tag } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Layout from '@/components/Layout';
import { supabase } from '@/integrations/supabase/client';
import projectPlaceholder from '@/assets/project-placeholder.jpg';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  category: string | null;
  tags: string[] | null;
  published_at: string | null;
  created_at: string;
  author_name: string | null;
  reading_time_minutes: number | null;
}

function estimateReadingTime(content: string | null): number {
  if (!content) return 1;
  return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
}

const Blog = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Blog | Peak Valley Aerials - Drone Photography Insights';

    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('published', true)
        .order('published_at', { ascending: false });
      if (!error && data) setPosts(data as unknown as BlogPost[]);
      setLoading(false);
    };
    fetchPosts();

    return () => { document.title = 'Peak Valley Aerials'; };
  }, []);

  const categories = ['All', ...new Set(posts.map((p: any) => p.category).filter(Boolean) as string[])];
  const filteredPosts = activeFilter === 'All' ? posts : posts.filter((p: any) => p.category === activeFilter);

  const getCoverImage = (post: BlogPost) => post.cover_image || null;
  const getSlug = (post: BlogPost) => post.slug;
  const getReadingTime = (post: BlogPost) => post.reading_time_minutes || estimateReadingTime(post.content);
  const getPublishedAt = (post: BlogPost) => post.published_at;
  const getAuthorName = (post: BlogPost) => post.author_name;

  return (
    <Layout>
      <PageMeta title="Blog - Drone Photography Insights & Tips" description="Expert insights on drone photography, photogrammetry, LiDAR scanning, and aerial mapping from the Peak Valley Aerials team in Houston, TX." />
      <section className="section-padding hero-gradient relative overflow-hidden pt-28 md:pt-32">
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-6xl font-bold mb-6">Blog</h1>
            <p className="text-xl leading-relaxed opacity-90">Insights, updates, and stories from Peak Valley Aerials</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/20"></div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          {categories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {categories.map((cat) => (
                <Button key={cat} onClick={() => setActiveFilter(cat)} variant={activeFilter === cat ? 'default' : 'outline'} size="sm">
                  {cat}
                </Button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                <Card key={i} className="overflow-hidden"><CardContent className="p-0">
                  <Skeleton className="aspect-[16/10] w-full" />
                  <div className="p-6 space-y-3"><Skeleton className="h-6 w-3/4" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></div>
                </CardContent></Card>
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <p className="text-lg">No blog posts yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post: any) => (
                <Link to={`/blog/${getSlug(post)}`} key={post._id || post.id}>
                  <Card className="overflow-hidden border-0 shadow-medium hover:shadow-elegant transition-all duration-300 group h-full">
                    <CardContent className="p-0">
                      {getCoverImage(post) && (
                        <div className="aspect-[16/10] overflow-hidden">
                          <img src={getCoverImage(post)} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
                          {post.category && <Badge variant="secondary">{post.category}</Badge>}
                          {getPublishedAt(post) && (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{new Date(getPublishedAt(post)).toLocaleDateString()}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{getReadingTime(post)} min</span>
                          </div>
                        </div>
                        <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">{post.title}</h3>
                        {post.excerpt && <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-3">{post.excerpt}</p>}
                        {getAuthorName(post) && (
                          <p className="text-xs text-muted-foreground mt-2">By {getAuthorName(post)}</p>
                        )}
                        {Array.isArray(post.tags) && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {(post.tags as string[]).slice(0, 3).map((tag: string, i: number) => (
                              <Badge key={i} variant="outline" className="text-xs">{tag}</Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
