import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import MarkdownToolbar from '@/components/admin/MarkdownToolbar';
import MarkdownPreview from '@/components/admin/MarkdownPreview';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Edit, Trash2, Plus, ArrowLeft, Star, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import ImageUploader from '@/components/admin/ImageUploader';

const UPLOAD_TIMEOUT_MS = 30000;
function withTimeout<T>(thenable: PromiseLike<T>, ms: number = 30000): Promise<T> {
  const promise = Promise.resolve(thenable);
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`Operation timed out after ${ms / 1000}s`)), ms)),
  ]);
}
interface UploadedImage {
  url: string;
  name: string;
  size: number;
  category: string;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  category: string | null;
  tags: string[] | null;
  published: boolean | null;
  published_at: string | null;
  created_at: string;
  author_name: string | null;
  author_bio: string | null;
  author_avatar: string | null;
  meta_title: string | null;
  meta_description: string | null;
  featured: boolean | null;
  reading_time_minutes: number | null;
}

const DEFAULT_AUTHOR_BIO = 'Peak Valley Aerials is a Houston-based drone photography and aerial services company specializing in construction documentation, real estate marketing, photogrammetry, and GIS mapping. Our FAA Part 107 certified pilots deliver stunning aerial visuals and precise data across Texas.';

const emptyForm = {
  title: '', slug: '', excerpt: '', content: '', cover_image: '', category: '', tags: '',
  published: false, author_name: 'Peak Valley Aerials', author_bio: DEFAULT_AUTHOR_BIO, author_avatar: '',
  meta_title: '', meta_description: '', featured: false,
};

function estimateReadingTime(content: string): number {
  if (!content) return 1;
  return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
}

const BlogManager = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<BlogPost[]>([]);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [deleting, setDeleting] = useState<BlogPost | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [coverImages, setCoverImages] = useState<UploadedImage[]>([]);
  const [authorImages, setAuthorImages] = useState<UploadedImage[]>([]);

  const fetchItems = useCallback(async () => {
    try {
      const { data, error } = await withTimeout(supabase.from('blog_posts').select('*').order('created_at', { ascending: false }));
      if (error) {
        toast({ title: 'Failed to load posts', description: error.message, variant: 'destructive' });
        return;
      }
      if (data) setItems(data as unknown as BlogPost[]);
    } catch (err: any) {
      toast({ title: 'Load Error', description: err?.message || 'Connection timeout. Please refresh.', variant: 'destructive' });
    }
  }, [toast]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const openCreate = () => { setForm(emptyForm); setCoverImages([]); setAuthorImages([]); setEditing(null); setIsCreating(true); };
  const openEdit = (item: BlogPost) => {
    setForm({
      title: item.title, slug: item.slug, excerpt: item.excerpt || '',
      content: item.content || '', cover_image: item.cover_image || '',
      category: item.category || '', published: item.published ?? false,
      tags: Array.isArray(item.tags) ? (item.tags as string[]).join(', ') : '',
      author_name: item.author_name || 'Peak Valley Aerials',
      author_bio: item.author_bio || DEFAULT_AUTHOR_BIO,
      author_avatar: item.author_avatar || '',
      meta_title: item.meta_title || '',
      meta_description: item.meta_description || '',
      featured: item.featured ?? false,
    });
    setCoverImages(item.cover_image ? [{ url: item.cover_image, name: 'cover', size: 0, category: 'Cover' }] : []);
    setAuthorImages(item.author_avatar ? [{ url: item.author_avatar, name: 'avatar', size: 0, category: 'Avatar' }] : []);
    setEditing(item);
    setIsCreating(true);
  };
  const cancel = () => { setIsCreating(false); setEditing(null); };

  const generateSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const insertMarkdown = (before: string, after = '', defaultText = '') => {
    const ta = contentRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = ta.value.substring(start, end) || defaultText;
    const newText = ta.value.substring(0, start) + before + selected + after + ta.value.substring(end);
    setForm(f => ({ ...f, content: newText }));
    setTimeout(() => {
      ta.focus();
      const cursorPos = start + before.length + selected.length + after.length;
      ta.setSelectionRange(cursorPos, cursorPos);
    }, 0);
  };

  const save = async () => {
    if (!form.title.trim()) {
      toast({ title: 'Title is required', variant: 'destructive' });
      return;
    }
    setSaving(true);
    try {
      const slug = form.slug || generateSlug(form.title);
      const tagsArr = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      const coverImage = form.cover_image || (coverImages.length > 0 ? coverImages[0].url : '');
      const authorAvatar = form.author_avatar || (authorImages.length > 0 ? authorImages[0].url : '');
      const readingTime = estimateReadingTime(form.content);

      // Preserve published_at on edit if already set; only set on first publish
      let publishedAt: string | null = null;
      if (form.published) {
        publishedAt = editing?.published_at || new Date().toISOString();
      }

      const payload = {
        title: form.title.trim(), slug, excerpt: form.excerpt || null,
        content: form.content || null, cover_image: coverImage || null,
        category: form.category || null, published: form.published,
        published_at: publishedAt,
        tags: (tagsArr.length > 0 ? tagsArr : []) as unknown as import('@/integrations/supabase/types').Json,
        author_name: form.author_name || 'Peak Valley Aerials',
        author_bio: form.author_bio || null,
        author_avatar: authorAvatar || null,
        meta_title: form.meta_title || null,
        meta_description: form.meta_description || null,
        featured: form.featured,
        reading_time_minutes: readingTime,
      };
      if (editing) {
        const { error } = await withTimeout(supabase.from('blog_posts').update(payload).eq('id', editing.id));
        if (error) {
          toast({ title: 'Failed to update post', description: error.message, variant: 'destructive' });
          return;
        }
        toast({ title: 'Blog post updated' });
      } else {
        const { error } = await withTimeout(supabase.from('blog_posts').insert(payload));
        if (error) {
          toast({ title: 'Failed to create post', description: error.message, variant: 'destructive' });
          return;
        }
        toast({ title: 'Blog post created' });
      }
      setIsCreating(false); setEditing(null); fetchItems();
    } catch (err) {
      toast({ title: 'Unexpected error', description: err instanceof Error ? err.message : 'Please try again.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      const { error } = await withTimeout(supabase.from('blog_posts').delete().eq('id', deleting.id));
      if (error) {
        toast({ title: 'Failed to delete post', description: error.message, variant: 'destructive' });
        setDeleting(null);
        return;
      }
      toast({ title: 'Deleted', variant: 'destructive' });
      setDeleting(null); fetchItems();
    } catch (err: any) {
      toast({ title: 'Unexpected error', description: err?.message || 'Please try again.', variant: 'destructive' });
    }
  };

  if (isCreating) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Button variant="ghost" size="sm" onClick={cancel}><ArrowLeft className="h-4 w-4" /></Button>
          <CardTitle>{editing ? 'Edit' : 'New'} Blog Post</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 max-w-3xl">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><Label>Title *</Label><Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} /></div>
            <div><Label>Slug</Label><Input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="auto-generated" /></div>
            <div><Label>Category</Label><Input value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} placeholder="e.g. Photogrammetry, Real Estate" /></div>
            <div><Label>Tags</Label><Input value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} placeholder="tag1, tag2, tag3" /></div>
          </div>

          {/* SEO */}
          <div className="space-y-2">
            <Label className="text-base font-medium">SEO Meta Description</Label>
            <p className="text-xs text-muted-foreground">Recommended 150-160 characters. Shown in search engine results.</p>
            <Textarea value={form.meta_description} onChange={e => setForm(f => ({ ...f, meta_description: e.target.value }))} rows={2} placeholder="Concise summary for search engines..." />
            <p className="text-xs text-muted-foreground">{form.meta_description.length}/160 characters</p>
          </div>

          <div><Label>Excerpt</Label><Textarea value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} rows={2} placeholder="Brief summary shown on blog listing cards" /></div>
          <div>
            <Label>Content</Label>
            <MarkdownToolbar
              textareaRef={contentRef}
              onInsert={insertMarkdown}
              showPreview={showPreview}
              onTogglePreview={() => setShowPreview(p => !p)}
            />
            {showPreview ? (
              <MarkdownPreview content={form.content} />
            ) : (
              <Textarea
                ref={contentRef}
                value={form.content}
                onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                rows={12}
                className="rounded-t-none border-t-0"
                placeholder="Write your blog post content using markdown..."
              />
            )}
          </div>

          {/* Cover Image */}
          <div className="space-y-2">
            <Label>Cover Image URL (or upload below)</Label>
            <Input value={form.cover_image} onChange={e => setForm(f => ({ ...f, cover_image: e.target.value }))} placeholder="https://..." />
          </div>
          <div className="space-y-2">
            <Label className="text-base font-medium">Upload Cover Image</Label>
            <ImageUploader
              projectSlug={`blog-${form.slug || generateSlug(form.title) || 'new'}`}
              existingImages={coverImages}
              onImagesChange={(imgs) => {
                setCoverImages(imgs);
                if (imgs.length > 0 && !form.cover_image) {
                  setForm(f => ({ ...f, cover_image: imgs[imgs.length - 1].url }));
                }
              }}
            />
          </div>

          {/* Author Info */}
          <div className="border-t pt-6 space-y-4">
            <h3 className="text-base font-semibold">Author Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label>Author Name</Label><Input value={form.author_name} onChange={e => setForm(f => ({ ...f, author_name: e.target.value }))} placeholder="Peak Valley Aerials" /></div>
              <div>
                <Label>Author Avatar URL (or upload below)</Label>
                <Input value={form.author_avatar} onChange={e => setForm(f => ({ ...f, author_avatar: e.target.value }))} placeholder="https://..." />
              </div>
            </div>
            <div><Label>Author Bio</Label><Textarea value={form.author_bio} onChange={e => setForm(f => ({ ...f, author_bio: e.target.value }))} rows={2} placeholder="Short bio about the author..." /></div>
            <div className="space-y-2">
              <Label>Upload Author Avatar</Label>
              <ImageUploader
                projectSlug={`blog-author-${form.slug || generateSlug(form.title) || 'new'}`}
                existingImages={authorImages}
                onImagesChange={(imgs) => {
                  setAuthorImages(imgs);
                  if (imgs.length > 0 && !form.author_avatar) {
                    setForm(f => ({ ...f, author_avatar: imgs[imgs.length - 1].url }));
                  }
                }}
              />
            </div>
          </div>

          {/* SEO Section */}
          <div className="border-t pt-6 space-y-4">
            <h3 className="text-base font-semibold">SEO Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label>Meta Title</Label><Input value={form.meta_title} onChange={e => setForm(f => ({ ...f, meta_title: e.target.value }))} placeholder="Custom title for search engines (defaults to post title)" maxLength={60} /><p className="text-xs text-muted-foreground mt-1">{form.meta_title.length}/60 chars</p></div>
              <div><Label>Meta Description</Label><Textarea value={form.meta_description} onChange={e => setForm(f => ({ ...f, meta_description: e.target.value }))} rows={2} placeholder="Description for search engines (defaults to excerpt)" maxLength={160} /><p className="text-xs text-muted-foreground mt-1">{form.meta_description.length}/160 chars</p></div>
            </div>
          </div>

          {/* Publishing Options */}
          <div className="border-t pt-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch checked={form.published} onCheckedChange={v => setForm(f => ({ ...f, published: v }))} />
                <Label>Published</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={form.featured} onCheckedChange={v => setForm(f => ({ ...f, featured: v }))} />
                <Label>Featured</Label>
              </div>
            </div>
            {form.content && (
              <p className="text-xs text-muted-foreground">Estimated reading time: {estimateReadingTime(form.content)} min</p>
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <Button onClick={save} disabled={!form.title.trim() || saving}>
              {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {saving ? 'Saving...' : 'Save'}
            </Button>
            <Button variant="outline" onClick={cancel}>Cancel</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Blog Posts</CardTitle>
          <Button onClick={openCreate} size="sm"><Plus className="h-4 w-4 mr-2" />New Post</Button>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="mb-4">No blog posts yet.</p>
              <Button onClick={openCreate}><Plus className="h-4 w-4 mr-2" />Create Post</Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map(item => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {item.featured && <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />}
                          {item.title}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{item.author_name || '-'}</TableCell>
                      <TableCell className="text-muted-foreground">{item.category || '-'}</TableCell>
                      <TableCell>
                        <Badge variant={item.published ? 'default' : 'outline'}>
                          {item.published ? 'Published' : 'Draft'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {new Date(item.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => openEdit(item)}><Edit className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => setDeleting(item)}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleting} onOpenChange={() => setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Blog Post</AlertDialogTitle>
            <AlertDialogDescription>Are you sure you want to delete "{deleting?.title}"? This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default BlogManager;
