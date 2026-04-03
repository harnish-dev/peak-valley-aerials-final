import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Tag, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import { supabase } from '@/integrations/supabase/client';
import projectPlaceholder from '@/assets/project-placeholder.jpg';

interface BlogPostData {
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
  author_bio: string | null;
  author_avatar: string | null;
  meta_title: string | null;
  meta_description: string | null;
  reading_time_minutes: number | null;
}

function estimateReadingTime(content: string | null): number {
  if (!content) return 1;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function renderMarkdownContent(content: string): string {
  if (/<[a-z][\s\S]*>/i.test(content)) return content;
  let html = content
    .replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold text-foreground mt-8 mb-3">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold text-foreground mt-10 mb-4">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold text-foreground mt-10 mb-4">$1</h1>')
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc text-muted-foreground leading-relaxed">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal text-muted-foreground leading-relaxed">$1</li>');
  return html
    .split(/\n\n+/)
    .map(para => `<p class="text-muted-foreground leading-relaxed mb-4">${para.replace(/\n/g, '<br>')}</p>`)
    .join('');
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostData | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostData[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) { setNotFound(true); setLoading(false); return; }
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();
      if (error || !data) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      const postData = data as unknown as BlogPostData;
      setPost(postData);
      if (postData.category) {
        const { data: related } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('published', true)
          .eq('category', postData.category)
          .neq('id', postData.id)
          .order('published_at', { ascending: false })
          .limit(3);
        if (related) setRelatedPosts(related as unknown as BlogPostData[]);
      }
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  const readingTime = post ? (post.reading_time_minutes || estimateReadingTime(post.content)) : 1;

  // SEO
  useEffect(() => {
    if (!post) return;
    const title = post.meta_title || post.title;
    const description = post.meta_description || post.excerpt || '';
    document.title = `${title} | Peak Valley Aerials Blog`;

    const setMeta = (name: string, content: string, attr = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.content = content;
    };
    setMeta('description', description);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:type', 'article', 'property');
    setMeta('og:url', window.location.href, 'property');
    if (post.cover_image) setMeta('og:image', post.cover_image, 'property');
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    if (post.cover_image) setMeta('twitter:image', post.cover_image);
    if (post.author_name) setMeta('article:author', post.author_name, 'property');

    const jsonLd = {
      '@context': 'https://schema.org', '@type': 'BlogPosting',
      headline: title, description,
      image: post.cover_image || undefined,
      datePublished: post.published_at || post.created_at,
      dateModified: post.published_at || post.created_at,
      author: post.author_name ? { '@type': 'Person', name: post.author_name, description: post.author_bio || undefined, image: post.author_avatar || undefined } : { '@type': 'Organization', name: 'Peak Valley Aerials' },
      publisher: { '@type': 'Organization', name: 'Peak Valley Aerials', url: 'https://peakvalleyaerials.com' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': window.location.href },
      articleSection: post.category || 'Blog',
      keywords: Array.isArray(post.tags) ? post.tags.join(', ') : '',
    };
    let script = document.getElementById('blog-jsonld') as HTMLScriptElement;
    if (!script) { script = document.createElement('script'); script.id = 'blog-jsonld'; script.type = 'application/ld+json'; document.head.appendChild(script); }
    script.textContent = JSON.stringify(jsonLd);

    return () => { document.title = 'Peak Valley Aerials'; script?.remove(); };
  }, [post]);

  if (loading) {
    return (
      <Layout>
        <article className="py-20">
          <div className="container mx-auto px-4 max-w-3xl">
            <Skeleton className="h-10 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-8" />
            <Skeleton className="aspect-[16/9] w-full rounded-xl mb-8" />
            <div className="space-y-4"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" /></div>
          </div>
        </article>
      </Layout>
    );
  }

  if (notFound || !post) {
    return (
      <Layout>
        <div className="py-20 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground mb-4">Post Not Found</h1>
            <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist or has been unpublished.</p>
            <Button asChild><Link to="/blog"><ArrowLeft className="mr-2 h-4 w-4" />Back to Blog</Link></Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding hero-gradient relative overflow-hidden pt-28 md:pt-32">
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              {post.category && <Badge variant="secondary">{post.category}</Badge>}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{post.title}</h1>
            <div className="flex items-center justify-center gap-4 text-sm opacity-90 flex-wrap">
              {post.published_at && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              )}
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{readingTime} min read</span>
              {post.author_name && (
                <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author_name}</span>
              )}
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/20"></div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-8">
            <Button variant="ghost" size="sm" asChild><Link to="/blog"><ArrowLeft className="mr-2 h-4 w-4" />All Posts</Link></Button>
          </div>

          {post.excerpt && (
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 border-l-4 border-primary pl-4">{post.excerpt}</p>
          )}

          {post.cover_image && (
            <div className="aspect-[16/9] rounded-xl overflow-hidden mb-10 shadow-lg">
              <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
            </div>
          )}

          <div
            className="prose prose-lg max-w-none text-foreground prose-headings:text-foreground prose-headings:font-bold prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-blockquote:border-primary prose-blockquote:text-muted-foreground prose-img:rounded-xl prose-img:shadow-md"
            dangerouslySetInnerHTML={{ __html: renderMarkdownContent(post.content || '') }}
          />

          {Array.isArray(post.tags) && post.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-border">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="w-4 h-4 text-muted-foreground" />
                {post.tags.map((tag, i) => (
                  <Badge key={i} variant="outline">{tag}</Badge>
                ))}
              </div>
            </div>
          )}

          {post.author_name && (
            <div className="mt-10 pt-8 border-t border-border">
              <div className="flex items-start gap-4">
                {post.author_avatar ? (
                  <img src={post.author_avatar} alt={post.author_name} className="w-16 h-16 rounded-full object-cover flex-shrink-0" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Written by</p>
                  <p className="font-semibold text-foreground text-lg">{post.author_name}</p>
                  {post.author_bio && <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{post.author_bio}</p>}
                </div>
              </div>
            </div>
          )}
        </div>

        {relatedPosts.length > 0 && (
          <div className="bg-muted/30 py-16 mt-16">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {relatedPosts.map((related) => (
                  <Link key={related.id} to={`/blog/${related.slug}`}>
                    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300 h-full">
                      <CardContent className="p-0">
                        {related.cover_image && (
                          <div className="aspect-[16/10] overflow-hidden">
                            <img src={related.cover_image} alt={related.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" onError={(e) => { e.currentTarget.src = projectPlaceholder; }} />
                          </div>
                        )}
                        <div className="p-5">
                          <div className="flex items-center gap-2 mb-2">
                            {related.category && <Badge variant="secondary" className="text-xs">{related.category}</Badge>}
                            <span className="text-xs text-muted-foreground">
                              {related.reading_time_minutes || estimateReadingTime(related.content)} min read
                            </span>
                          </div>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">{related.title}</h3>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </article>
    </Layout>
  );
};

export default BlogPost;
