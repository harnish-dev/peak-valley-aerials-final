import { useState, useRef, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Upload, X, Loader2, Ban } from 'lucide-react';
import { toast } from 'sonner';

const MAX_PROJECT_BYTES = 50 * 1024 * 1024; // 50 MB
const UPLOAD_TIMEOUT_MS = 120000; // 120s per file — generous for large files on slower connections
const CATEGORY_OPTIONS = ['Aerial', 'Ground', 'Interior', 'Exterior', 'Progress', 'Detail', 'Other'];

function withTimeout<T>(promise: Promise<T>, ms: number = UPLOAD_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`Upload timed out after ${ms / 1000}s. Check your connection and try again.`)), ms)),
  ]);
}

interface UploadedImage {
  url: string;
  name: string;
  size: number;
  category: string;
}

interface ImageUploaderProps {
  projectSlug: string;
  existingImages: UploadedImage[];
  onImagesChange: (images: UploadedImage[]) => void;
}

const ImageUploader = ({ projectSlug, existingImages, onImagesChange }: ImageUploaderProps) => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Aerial');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const cancelRef = useRef(false);

  const totalUsed = existingImages.reduce((sum, img) => sum + img.size, 0);
  const usagePercent = Math.round((totalUsed / MAX_PROJECT_BYTES) * 100);

  const guessCategory = (filename: string): string => {
    const lower = filename.toLowerCase();
    if (lower.includes('aerial') || lower.includes('drone')) return 'Aerial';
    if (lower.includes('ground') || lower.includes('exterior')) return 'Ground';
    if (lower.includes('interior') || lower.includes('indoor')) return 'Interior';
    if (lower.includes('progress')) return 'Progress';
    if (lower.includes('detail') || lower.includes('closeup')) return 'Detail';
    return selectedCategory;
  };

  const cancelUpload = useCallback(() => {
    cancelRef.current = true;
    toast.info('Upload cancelled. Already uploaded files are kept.');
  }, []);

  const triggerFileSelect = useCallback(() => {
    console.log('[ImageUploader] triggerFileSelect called, ref exists:', !!fileInputRef.current);
    fileInputRef.current?.click();
  }, []);

  const uploadFiles = useCallback(async (files: File[]) => {
    if (!files.length) return;
    console.log('[ImageUploader] uploadFiles called with', files.length, 'files');

    const newTotalSize = files.reduce((s, f) => s + f.size, 0) + totalUsed;
    if (newTotalSize > MAX_PROJECT_BYTES) {
      toast.error(`Upload would exceed the 50 MB limit. ${Math.round((MAX_PROJECT_BYTES - totalUsed) / 1024 / 1024)} MB remaining.`);
      return;
    }

    // Verify auth before uploading
    let session;
    try {
      const { data } = await withTimeout(supabase.auth.getSession(), 10000);
      session = data.session;
    } catch {
      toast.error('Session check timed out. Please refresh the page.');
      setUploading(false);
      return;
    }
    
    if (!session) {
      toast.error('You must be logged in to upload images. Please refresh and sign in again.');
      setUploading(false);
      return;
    }
    console.log('[ImageUploader] Auth verified, email:', session.user?.email);

    cancelRef.current = false;
    setUploading(true);
    setUploadProgress(0);
    const uploaded: UploadedImage[] = [];
    let errorCount = 0;

    for (let i = 0; i < files.length; i++) {
      if (cancelRef.current) break;

      const file = files[i];
      setUploadStatus(`Uploading ${i + 1} of ${files.length}: ${file.name}`);
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const path = `${projectSlug}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const category = guessCategory(file.name);

      try {
        console.log('[ImageUploader] Uploading to path:', path);
        let uploadError: any = null;
        const { error } = await withTimeout(
          supabase.storage.from('project-images').upload(path, file, { cacheControl: '3600', upsert: false })
        );
        uploadError = error;

        // Retry once on auth errors (stale token after tab switch)
        if (uploadError && (uploadError.message?.includes('not authorized') || uploadError.message?.includes('JWT'))) {
          console.log('[ImageUploader] Auth error, refreshing session and retrying...');
          try {
            const { data: { session: refreshed } } = await withTimeout(supabase.auth.refreshSession(), 10000);
            if (refreshed) {
              const retryPath = `${projectSlug}/${Date.now()}-${Math.random().toString(36).slice(2)}-retry.${ext}`;
              const { error: retryErr } = await withTimeout(
                supabase.storage.from('project-images').upload(retryPath, file, { cacheControl: '3600', upsert: false })
              );
              if (!retryErr) {
                uploadError = null;
                const { data: retryUrlData } = supabase.storage.from('project-images').getPublicUrl(retryPath);
                uploaded.push({ url: retryUrlData.publicUrl, name: file.name, size: file.size, category });
                setUploadProgress(Math.round(((i + 1) / files.length) * 100));
                continue;
              }
            }
          } catch (refreshErr) {
            console.error('[ImageUploader] Session refresh failed:', refreshErr);
          }
        }

        if (uploadError) {
          console.error(`[ImageUploader] Upload error for ${file.name}:`, uploadError);
          toast.error(`Failed to upload ${file.name}: ${uploadError.message}`);
          errorCount++;
          continue;
        }

        const { data: urlData } = supabase.storage.from('project-images').getPublicUrl(path);
        console.log('[ImageUploader] Upload success:', file.name);

        uploaded.push({
          url: urlData.publicUrl,
          name: file.name,
          size: file.size,
          category,
        });
      } catch (err: any) {
        console.error(`[ImageUploader] Upload exception for ${file.name}:`, err);
        toast.error(`Failed to upload ${file.name}: ${err?.message || 'Unknown error'}`);
        errorCount++;
      }

      setUploadProgress(Math.round(((i + 1) / files.length) * 100));
    }

    if (uploaded.length > 0) {
      onImagesChange([...existingImages, ...uploaded]);
      toast.success(`${uploaded.length} image(s) uploaded successfully.${errorCount > 0 ? ` ${errorCount} failed.` : ''}`);
    } else if (!cancelRef.current && errorCount > 0) {
      toast.error(`All ${errorCount} upload(s) failed. Check your connection and try again.`);
    }
    setUploading(false);
    setUploadProgress(0);
    setUploadStatus('');
  }, [projectSlug, existingImages, totalUsed, selectedCategory, onImagesChange]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    if (files.length === 0) {
      toast.error('No image files found. Please drop JPG, PNG, or WebP files.');
      return;
    }
    uploadFiles(files);
  }, [uploadFiles]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    console.log('[ImageUploader] handleFileSelect, files:', files.length);
    if (files.length > 0) uploadFiles(files);
  };

  const removeImage = async (index: number) => {
    const img = existingImages[index];
    try {
      const urlParts = img.url.split('/project-images/');
      if (urlParts[1]) {
        await supabase.storage.from('project-images').remove([decodeURIComponent(urlParts[1])]);
      }
    } catch { /* best effort */ }
    const updated = existingImages.filter((_, i) => i !== index);
    onImagesChange(updated);
    toast.success('Image removed.');
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-4">
      {/* Hidden file input — outside drop zone to avoid click conflicts */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
        onClick={(e) => { e.currentTarget.value = ''; }} // Clear value on click so same files can be selected again without aborting stream
      />

      {/* Usage bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Storage: {formatSize(totalUsed)} / 50 MB</span>
          <span>{usagePercent}%</span>
        </div>
        <Progress value={usagePercent} className="h-2" />
      </div>

      {/* Category selector */}
      <div className="flex items-center gap-2">
        <Label className="text-sm shrink-0">Default category:</Label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-2 py-1 border rounded text-sm bg-background"
        >
          {CATEGORY_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setDragOver(true); }}
        onDragLeave={(e) => { e.stopPropagation(); setDragOver(false); }}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          dragOver ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50'
        } ${uploading ? 'pointer-events-none opacity-50' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!uploading) triggerFileSelect();
        }}
      >
        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          Drag & drop images here, or click to browse
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          JPG, PNG, WebP — auto-categorized by filename
        </p>
      </div>

      {/* Upload progress with cancel */}
      {uploading && (
        <div className="space-y-2 p-3 border rounded-lg bg-muted/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <p className="text-sm font-medium">{uploadStatus || 'Uploading...'}</p>
            </div>
            <Button type="button" variant="destructive" size="sm" onClick={cancelUpload}>
              <Ban className="h-3 w-3 mr-1" /> Cancel
            </Button>
          </div>
          <Progress value={uploadProgress} className="h-2" />
          <p className="text-xs text-muted-foreground text-right">{uploadProgress}%</p>
        </div>
      )}

      {/* Uploaded images grid */}
      {existingImages.length > 0 && (
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
          {existingImages.map((img, i) => (
            <div key={`${img.url}-${i}`} className="relative group border rounded-md overflow-hidden">
              <img src={img.url} alt={img.name} className="w-full h-24 object-cover" loading="lazy" />
              <div className="p-1.5 space-y-1">
                <div className="text-xs truncate text-muted-foreground" title={img.name}>{img.name}</div>
                <select
                  value={img.category}
                  onChange={(e) => {
                    const updated = [...existingImages];
                    updated[i] = { ...updated[i], category: e.target.value };
                    onImagesChange(updated);
                  }}
                  className="w-full text-[10px] px-1 py-0.5 border rounded bg-background"
                >
                  {CATEGORY_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-1 right-1 bg-destructive/90 text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
