import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Edit, Trash2, Plus, ArrowLeft, Upload, X, Loader2 } from 'lucide-react';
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
const CATEGORY_OPTIONS = [
  'Aerial Photography', 'Ground Photography', 'Photogrammetry', 'GIS & Mapping',
  'Construction Progress', 'Real Estate', 'Commercial', 'Residential',
  'Infrastructure', 'Industrial', 'Interior', 'Other',
];

const TAG_OPTIONS = [
  'Drone', 'Aerial', '4K Video', 'Photography', 'Mapping', 'Orthomosaic',
  'LiDAR', '3D Model', 'Virtual Tour', 'Progress Monitoring', 'Inspection',
  'Thermal', 'Night', 'Twilight', 'HDR', 'Panorama', 'Time-lapse',
];

const currentYear = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: 20 }, (_, i) => String(currentYear - i));

interface UploadedImage {
  url: string;
  name: string;
  size: number;
  category: string;
}

interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  category: string | null;
  location: string | null;
  date: string | null;
  cover_image: string | null;
  images: UploadedImage[] | null;
  tags: string[] | null;
  featured: boolean | null;
  published: boolean | null;
  created_at: string;
}

const emptyForm = {
  title: '', slug: '', description: '', category: '', location: '',
  date: String(currentYear), cover_image: '', featured: false, published: true, tags: [] as string[],
};

const PortfolioManager = () => {
  const { toast } = useToast();
  const [items, setItems] = useState<PortfolioProject[]>([]);
  const [editing, setEditing] = useState<PortfolioProject | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [deleting, setDeleting] = useState<PortfolioProject | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadingCover, setUploadingCover] = useState(false);

  const fetchItems = useCallback(async () => {
    try {
      const { data, error } = await withTimeout(supabase.from('portfolio_projects').select('*').order('created_at', { ascending: false }));
      if (error) {
        toast({ title: 'Failed to load portfolio projects', description: error.message, variant: 'destructive' });
        return;
      }
      if (data) setItems(data as unknown as PortfolioProject[]);
    } catch (err: any) {
      toast({ title: 'Load Error', description: err?.message || 'Connection timeout. Please refresh.', variant: 'destructive' });
    }
  }, [toast]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const openCreate = () => { setForm(emptyForm); setUploadedImages([]); setEditing(null); setIsCreating(true); };
  const openEdit = (item: PortfolioProject) => {
    setForm({
      title: item.title, slug: item.slug, description: item.description || '',
      category: item.category || '', location: item.location || '', date: item.date || String(currentYear),
      cover_image: item.cover_image || '', featured: item.featured ?? false, published: item.published ?? true,
      tags: Array.isArray(item.tags) ? (item.tags as string[]) : [],
    });
    setUploadedImages(Array.isArray(item.images) ? (item.images as UploadedImage[]) : []);
    setEditing(item);
    setIsCreating(true);
  };
  const cancel = () => { setIsCreating(false); setEditing(null); };

  const generateSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const save = async () => {
    const slug = form.slug || generateSlug(form.title);
    const coverImage = form.cover_image || (uploadedImages.length > 0 ? uploadedImages[0].url : '');
    const payload = {
      title: form.title, slug, description: form.description || null,
      category: form.category || null, location: form.location || null,
      date: form.date || null, cover_image: coverImage || null,
      featured: form.featured, published: form.published,
      tags: (form.tags.length > 0 ? form.tags : []) as unknown as Json,
      images: (uploadedImages.length > 0 ? uploadedImages : []) as unknown as Json,
    };
    try {
      if (editing) {
        const { error } = await withTimeout(supabase.from('portfolio_projects').update(payload).eq('id', editing.id));
        if (error) { toast({ title: 'Update failed', description: error.message, variant: 'destructive' }); return; }
        toast({ title: 'Portfolio project updated' });
      } else {
        const { error } = await withTimeout(supabase.from('portfolio_projects').insert(payload));
        if (error) { toast({ title: 'Create failed', description: error.message, variant: 'destructive' }); return; }
        toast({ title: 'Portfolio project created' });
      }
      setIsCreating(false); setEditing(null); fetchItems();
    } catch (err: any) {
      toast({ title: 'Unexpected error', description: err?.message || 'Please try again.', variant: 'destructive' });
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      const { error } = await withTimeout(supabase.from('portfolio_projects').delete().eq('id', deleting.id));
      if (error) {
        toast({ title: 'Failed to delete project', description: error.message, variant: 'destructive' });
        setDeleting(null);
        return;
      }
      toast({ title: 'Deleted', variant: 'destructive' });
      setDeleting(null); fetchItems();
    } catch (err: any) {
      toast({ title: 'Unexpected error', description: err?.message || 'Please try again.', variant: 'destructive' });
    }
  };

  const toggleTag = (tag: string) => {
    setForm(f => ({
      ...f,
      tags: f.tags.includes(tag) ? f.tags.filter(t => t !== tag) : [...f.tags, tag],
    }));
  };

  const uploadCoverImage = async (file: File) => {
    if (file.size > 5 * 1024 * 1024) { toast({ title: 'File too large', description: 'Limit is 5MB', variant: 'destructive' }); return; }
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const path = `covers/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    try {
      setUploadingCover(true);
      const { error } = await supabase.storage.from('project-images').upload(path, file, { cacheControl: '3600', upsert: false });
      if (error) {
        toast({ title: 'Failed to upload cover image', description: error.message, variant: 'destructive' });
        return;
      }
      const { data: urlData } = supabase.storage.from('project-images').getPublicUrl(path);
      setForm(f => ({ ...f, cover_image: urlData.publicUrl }));
      toast({ title: 'Cover image uploaded' });
    } catch (err: any) {
      toast({ title: 'Upload error', description: err?.message || 'Please check your connection and try again.', variant: 'destructive' });
    } finally {
      setUploadingCover(false);
    }
  };

  const coverInputRef = useRef<HTMLInputElement>(null);

  if (isCreating) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Button variant="ghost" size="sm" onClick={cancel}><ArrowLeft className="h-4 w-4" /></Button>
          <CardTitle>{editing ? 'Edit' : 'New'} Portfolio Project</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><Label>Title *</Label><Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} /></div>
            <div><Label>Slug</Label><Input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="auto-generated" /></div>
            <div>
              <Label>Category</Label>
              <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {CATEGORY_OPTIONS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div><Label>Location</Label><Input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} /></div>
            <div>
              <Label>Year</Label>
              <Select value={form.date} onValueChange={v => setForm(f => ({ ...f, date: v }))}>
                <SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger>
                <SelectContent>
                  {YEAR_OPTIONS.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-base font-medium">Project Description *</Label>
            <p className="text-xs text-muted-foreground">Describe the project scope, client goals, services provided, and results. This appears on the public portfolio page.</p>
            <Textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={6}
              placeholder="Example: Peak Valley Aerials provided comprehensive aerial photography and photogrammetry services for this 45-acre commercial development in Houston. Our team captured weekly progress documentation over 8 months, delivering high-resolution orthomosaic maps and 3D site models that helped the project team track construction milestones and communicate progress to stakeholders."
            />
            <p className="text-xs text-muted-foreground">{form.description.length} characters</p>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label>Tags</Label>
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map(tag => (
                <Badge
                  key={tag}
                  variant={form.tags.includes(tag) ? 'default' : 'outline'}
                  className="cursor-pointer select-none"
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Cover Image Upload */}
          <div className="space-y-2">
            <Label>Cover Image</Label>
            {form.cover_image ? (
              <div className="relative w-48">
                <img src={form.cover_image} alt="Cover" className="w-48 h-32 object-cover rounded-md border" />
                <button
                  type="button"
                  onClick={() => setForm(f => ({ ...f, cover_image: '' }))}
                  className="absolute top-1 right-1 bg-destructive/90 text-destructive-foreground rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => !uploadingCover && coverInputRef.current?.click()}
                className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors w-48 ${uploadingCover ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-primary/50'}`}
              >
                {uploadingCover ? (
                  <div className="flex flex-col items-center justify-center py-1">
                    <Loader2 className="h-6 w-6 mx-auto mb-1 animate-spin text-primary" />
                    <p className="text-xs text-muted-foreground">Uploading...</p>
                  </div>
                ) : (
                  <>
                    <Upload className="h-6 w-6 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Click to upload</p>
                  </>
                )}
              </div>
            )}
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => { if (e.target.files?.[0]) uploadCoverImage(e.target.files[0]); }}
              onClick={e => { e.currentTarget.value = ''; }}
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Project Images</Label>
            <p className="text-sm text-muted-foreground">Upload images for this portfolio project (50 MB limit).</p>
            <ImageUploader
              projectSlug={`portfolio-${form.slug || generateSlug(form.title) || 'new'}`}
              existingImages={uploadedImages}
              onImagesChange={setUploadedImages}
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2"><Switch checked={form.featured} onCheckedChange={v => setForm(f => ({ ...f, featured: v }))} /><Label>Featured</Label></div>
            <div className="flex items-center gap-2"><Switch checked={form.published} onCheckedChange={v => setForm(f => ({ ...f, published: v }))} /><Label>Published</Label></div>
          </div>
          <div className="flex gap-2 pt-2">
            <Button onClick={save} disabled={!form.title}>Save</Button>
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
          <CardTitle>Portfolio Projects</CardTitle>
          <Button onClick={openCreate} size="sm"><Plus className="h-4 w-4 mr-2" />New Project</Button>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="mb-4">No portfolio projects yet.</p>
              <Button onClick={openCreate}><Plus className="h-4 w-4 mr-2" />Create Project</Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Images</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map(item => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <p className="font-medium">{item.title}</p>
                        {item.featured && <Badge variant="secondary" className="text-xs mt-1">Featured</Badge>}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{item.category || '-'}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {Array.isArray(item.images) ? (item.images as UploadedImage[]).length : 0}
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.published ? 'default' : 'outline'}>
                          {item.published ? 'Published' : 'Draft'}
                        </Badge>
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
            <AlertDialogTitle>Delete Portfolio Project</AlertDialogTitle>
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

export default PortfolioManager;
