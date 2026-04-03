import { useState, useEffect, useRef, useCallback } from 'react';
import { format, parse } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Save, X, CalendarIcon, Plus, Trash2, Image, Upload, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { ProjectConfig } from '@/hooks/useProjectStorage';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { DEFAULT_CONTACT, DEFAULT_NOTES } from '@/lib/projectDefaults';
import SummaryFields from './SummaryFields';
import ImageUploader from '@/components/admin/ImageUploader';

const UPLOAD_TIMEOUT_MS = 120000; // 120s per file — generous for large files on slow connections

function withTimeout<T>(promise: Promise<T>, ms: number = UPLOAD_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`Upload timed out after ${ms / 1000}s. Check your connection and try again.`)), ms)),
  ]);
}

interface ProjectFormProps {
  project?: ProjectConfig | null;
  onSave: (project: Omit<ProjectConfig, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onCancel: () => void;
}

const generateSlug = (value: string): string => {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
};

const tryParseDate = (str?: string): Date | undefined => {
  if (!str) return undefined;
  // Try standard Date parsing first
  const d = new Date(str);
  if (!isNaN(d.getTime())) return d;
  // Try parsing "MMM yyyy" format (e.g. "Jan 2026") that we store for before/after dates
  try {
    const parsed = parse(str, 'MMM yyyy', new Date());
    if (!isNaN(parsed.getTime())) return parsed;
  } catch { /* ignore */ }
  // Try "MMMM yyyy" (e.g. "January 2026") for project date
  try {
    const parsed = parse(str, 'MMMM yyyy', new Date());
    if (!isNaN(parsed.getTime())) return parsed;
  } catch { /* ignore */ }
  // Try "MMMM d, yyyy" (e.g. "January 15, 2026") for capture date
  try {
    const parsed = parse(str, 'MMMM d, yyyy', new Date());
    if (!isNaN(parsed.getTime())) return parsed;
  } catch { /* ignore */ }
  return undefined;
};

const parseValueUnit = (str: string | undefined, defaultUnit: string) => {
  if (!str) return { value: '', unit: defaultUnit };
  const match = str.match(/^([\d.]+)\s*(.+)$/);
  if (match) return { value: match[1], unit: match[2].trim() };
  return { value: str, unit: defaultUnit };
};

const DRAFT_KEY = 'admin-project-form-draft';

const ProjectForm = ({ project, onSave, onCancel }: ProjectFormProps) => {
  const isEditing = !!project;
  const initialized = useRef(false);
  const [saving, setSaving] = useState(false);

  const [showDraftBanner, setShowDraftBanner] = useState(false);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const hasDraft = useRef(false);
  if (!initialized.current && !isEditing) {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) hasDraft.current = true;
    } catch { /* ignore */ }
  }

  const d: Record<string, any> | null = null;

  // Basic
  const [name, setName] = useState(d?.name || '');
  const [slug, setSlug] = useState(d?.slug || '');
  const [allowedEmails, setAllowedEmails] = useState(d?.allowedEmails || '');
  const [client, setClient] = useState(d?.client || '');
  const [projectType, setProjectType] = useState(d?.projectType || '');
  const [description, setDescription] = useState(d?.description || '');
  const [location, setLocation] = useState(d?.location || '');
  const [projectDate, setProjectDate] = useState<Date | undefined>(d?.projectDate ? new Date(d.projectDate) : undefined);
  const [drivePhotos, setDrivePhotos] = useState(d?.drivePhotos || '');
  const [driveVideos, setDriveVideos] = useState(d?.driveVideos || '');
  const [driveReports, setDriveReports] = useState(d?.driveReports || '');
  const [driveDownloads, setDriveDownloads] = useState(d?.driveDownloads || '');

  // Summary
  const [captureDate, setCaptureDate] = useState<Date | undefined>(d?.captureDate ? new Date(d.captureDate) : undefined);
  const [areaValue, setAreaValue] = useState(d?.areaValue || '');
  const [areaUnit, setAreaUnit] = useState(d?.areaUnit || 'acres');
  const [gsdValue, setGsdValue] = useState(d?.gsdValue || '');
  const [gsdUnit, setGsdUnit] = useState(d?.gsdUnit || 'cm/pixel');
  const [coordinateSystem, setCoordinateSystem] = useState(d?.coordinateSystem || '');
  const [deliverables, setDeliverables] = useState<string[]>(d?.deliverables || []);

  // Hero Images
  const [heroImages, setHeroImages] = useState<string[]>(d?.heroImages || []);
  const [newHeroImage, setNewHeroImage] = useState('');

  // Videos
  const [videoItems, setVideoItems] = useState<{ platform: 'youtube' | 'vimeo'; id: string; title?: string }[]>(d?.videoItems || []);
  const [newVideoPlatform, setNewVideoPlatform] = useState<'youtube' | 'vimeo'>('youtube');
  const [newVideoId, setNewVideoId] = useState('');
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [youtubeVideoId, setYoutubeVideoId] = useState(d?.youtubeVideoId || '');
  const [vimeoId, setVimeoId] = useState(d?.vimeoId || '');

  // Orthomosaic
  const [orthoEnabled, setOrthoEnabled] = useState(d?.orthoEnabled || false);
  const [orthoTileUrl, setOrthoTileUrl] = useState(d?.orthoTileUrl || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png');
  const [orthoCenterLat, setOrthoCenterLat] = useState(d?.orthoCenterLat || '');
  const [orthoCenterLng, setOrthoCenterLng] = useState(d?.orthoCenterLng || '');
  const [orthoZoom, setOrthoZoom] = useState(d?.orthoZoom || '14');

  // Before/After
  const [beforeAfterItems, setBeforeAfterItems] = useState<{
    beforeImage: string; afterImage: string;
    beforeLabel?: string; afterLabel?: string;
    beforeDate?: string; afterDate?: string;
  }[]>(d?.beforeAfterItems || []);
  const [baUploading, setBaUploading] = useState<string | null>(null);
  const [heroUploading, setHeroUploading] = useState(false);

  // Virtual Tour
  const [virtualTourUrl, setVirtualTourUrl] = useState(d?.virtualTourUrl || '');

  // Uploaded images
  const [uploadedImages, setUploadedImages] = useState<{ url: string; name: string; size: number; category: string }[]>(d?.uploadedImages || []);

  // Notes
  const [notesCoordSystem, setNotesCoordSystem] = useState(d?.notesCoordSystem || DEFAULT_NOTES.coordinateSystem);
  const [fileInstructions, setFileInstructions] = useState(d?.fileInstructions || DEFAULT_NOTES.fileInstructions);
  const [softwareRecs, setSoftwareRecs] = useState(d?.softwareRecs || DEFAULT_NOTES.softwareRecommendations.join(', '));
  const [additionalNotes, setAdditionalNotes] = useState(d?.additionalNotes || DEFAULT_NOTES.additionalNotes);

  // Contact
  const [contactEmail, setContactEmail] = useState(d?.contactEmail || DEFAULT_CONTACT.email);
  const [contactPhone, setContactPhone] = useState(d?.contactPhone || DEFAULT_CONTACT.phone);
  const [showApprovalButton, setShowApprovalButton] = useState(d?.showApprovalButton ?? DEFAULT_CONTACT.showApprovalButton);

  useEffect(() => {
    initialized.current = true;
    if (!isEditing && hasDraft.current) {
      setShowDraftBanner(true);
    }
  }, [isEditing]);

  // Restore draft into form state
  const restoreDraft = useCallback(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (!saved) return;
      const d = JSON.parse(saved);
      setName(d.name || '');
      setSlug(d.slug || '');
      setAllowedEmails(d.allowedEmails || '');
      setClient(d.client || '');
      setProjectType(d.projectType || '');
      setDescription(d.description || '');
      setLocation(d.location || '');
      setProjectDate(d.projectDate ? new Date(d.projectDate) : undefined);
      setDrivePhotos(d.drivePhotos || '');
      setDriveVideos(d.driveVideos || '');
      setDriveReports(d.driveReports || '');
      setDriveDownloads(d.driveDownloads || '');
      setCaptureDate(d.captureDate ? new Date(d.captureDate) : undefined);
      setAreaValue(d.areaValue || '');
      setAreaUnit(d.areaUnit || 'acres');
      setGsdValue(d.gsdValue || '');
      setGsdUnit(d.gsdUnit || 'cm/pixel');
      setCoordinateSystem(d.coordinateSystem || '');
      setDeliverables(d.deliverables || []);
      setHeroImages(d.heroImages || []);
      setYoutubeVideoId(d.youtubeVideoId || '');
      setVimeoId(d.vimeoId || '');
      setVideoItems(d.videoItems || []);
      setOrthoEnabled(d.orthoEnabled || false);
      setOrthoTileUrl(d.orthoTileUrl || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png');
      setOrthoCenterLat(d.orthoCenterLat || '');
      setOrthoCenterLng(d.orthoCenterLng || '');
      setOrthoZoom(d.orthoZoom || '14');
      setBeforeAfterItems(d.beforeAfterItems || []);
      setVirtualTourUrl(d.virtualTourUrl || '');
      setUploadedImages(d.uploadedImages || []);
      setNotesCoordSystem(d.notesCoordSystem || DEFAULT_NOTES.coordinateSystem);
      setFileInstructions(d.fileInstructions || DEFAULT_NOTES.fileInstructions);
      setSoftwareRecs(d.softwareRecs || DEFAULT_NOTES.softwareRecommendations.join(', '));
      setAdditionalNotes(d.additionalNotes || DEFAULT_NOTES.additionalNotes);
      setContactEmail(d.contactEmail || DEFAULT_CONTACT.email);
      setContactPhone(d.contactPhone || DEFAULT_CONTACT.phone);
      setShowApprovalButton(d.showApprovalButton ?? DEFAULT_CONTACT.showApprovalButton);
      setDraftLoaded(true);
    } catch { /* ignore corrupt draft */ }
    setShowDraftBanner(false);
  }, []);

  const dismissDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY);
    setShowDraftBanner(false);
  }, []);

  // Auto-save draft to localStorage (debounced, only for new projects)
  // Skip auto-save while draft banner is showing to avoid overwriting with empty state
  useEffect(() => {
    if (isEditing || showDraftBanner) return;
    const timeout = setTimeout(() => {
      const formData = {
        name, slug, allowedEmails, client, projectType, description, location,
        projectDate: projectDate?.toISOString(),
        drivePhotos, driveVideos, driveReports, driveDownloads,
        captureDate: captureDate?.toISOString(),
        areaValue, areaUnit, gsdValue, gsdUnit, coordinateSystem, deliverables,
        heroImages, youtubeVideoId, vimeoId, videoItems,
        orthoEnabled, orthoTileUrl, orthoCenterLat, orthoCenterLng, orthoZoom,
        beforeAfterItems,
        virtualTourUrl, uploadedImages,
        notesCoordSystem, fileInstructions, softwareRecs, additionalNotes,
        contactEmail, contactPhone, showApprovalButton,
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
    }, 500);
    return () => clearTimeout(timeout);
  }, [
    isEditing, showDraftBanner, name, slug, allowedEmails, client, projectType, description, location, projectDate,
    drivePhotos, driveVideos, driveReports, driveDownloads,
    captureDate, areaValue, areaUnit, gsdValue, gsdUnit, coordinateSystem, deliverables,
    heroImages, youtubeVideoId, vimeoId, videoItems,
    orthoEnabled, orthoTileUrl, orthoCenterLat, orthoCenterLng, orthoZoom,
    beforeAfterItems,
    virtualTourUrl, uploadedImages,
    notesCoordSystem, fileInstructions, softwareRecs, additionalNotes,
    contactEmail, contactPhone, showApprovalButton,
  ]);

  const clearDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY);
  }, []);

  // Populate form when editing an existing project
  useEffect(() => {
    if (project) {
      setName(project.name);
      setSlug(project.slug);
      setAllowedEmails((project.allowedEmails || []).join('\n'));
      setClient(project.client || '');
      setProjectType(project.projectType || '');
      setDescription(project.description || '');
      setLocation(project.location || '');
      setProjectDate(tryParseDate(project.date));
      setDrivePhotos(project.driveLinks?.photos || '');
      setDriveVideos(project.driveLinks?.videos || '');
      setDriveReports(project.driveLinks?.reports || '');
      setDriveDownloads(project.driveLinks?.downloads || '');

      setCaptureDate(tryParseDate(project.summary?.captureDate));
      const area = parseValueUnit(project.summary?.areaCovered, 'acres');
      setAreaValue(area.value);
      setAreaUnit(area.unit);
      const gsd = parseValueUnit(project.summary?.gsd, 'cm/pixel');
      setGsdValue(gsd.value);
      setGsdUnit(gsd.unit);
      setCoordinateSystem(project.summary?.coordinateSystem || '');
      setDeliverables(project.summary?.deliverables || []);

      setHeroImages(project.heroImages || []);
      setYoutubeVideoId(project.youtubeVideoId || '');
      setVimeoId(project.vimeoId || '');
      setVideoItems(project.videos || []);
      setVirtualTourUrl(project.virtualTourUrl || '');

      if (project.orthomosaic) {
        setOrthoEnabled(true);
        setOrthoTileUrl(project.orthomosaic.tileUrl || 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png');
        setOrthoCenterLat(String(project.orthomosaic.centerLat || ''));
        setOrthoCenterLng(String(project.orthomosaic.centerLng || ''));
        setOrthoZoom(String(project.orthomosaic.zoom || '14'));
      }

      if (project.beforeAfterItems && project.beforeAfterItems.length > 0) {
        setBeforeAfterItems(project.beforeAfterItems);
      } else if (project.beforeAfter) {
        setBeforeAfterItems([project.beforeAfter]);
      }

      setUploadedImages((project as any).uploadedImages || []);

      setNotesCoordSystem(project.notes?.coordinateSystem || DEFAULT_NOTES.coordinateSystem);
      setFileInstructions(project.notes?.fileInstructions || DEFAULT_NOTES.fileInstructions);
      setSoftwareRecs(project.notes?.softwareRecommendations?.join(', ') || DEFAULT_NOTES.softwareRecommendations.join(', '));
      setAdditionalNotes(project.notes?.additionalNotes || DEFAULT_NOTES.additionalNotes);

      setContactEmail(project.contact?.email || DEFAULT_CONTACT.email);
      setContactPhone(project.contact?.phone || DEFAULT_CONTACT.phone);
      setShowApprovalButton(project.contact?.showApprovalButton ?? DEFAULT_CONTACT.showApprovalButton);
    }
  }, [project]);

  const handleNameChange = (value: string) => {
    setName(value);
    if (!project) setSlug(generateSlug(value));
  };

  // Upload helper for hero / before-after images — with retry on auth failure
  const uploadImage = async (file: File, pathPrefix: string): Promise<string | null> => {
    // Verify session, refreshing if needed
    let session;
    try {
      const { data } = await withTimeout(supabase.auth.getSession(), 10000);
      session = data.session;
    } catch {
      toast.error('Session check timed out. Please try again.');
      return null;
    }
    if (!session) {
      toast.error('Not authenticated. Please sign in again.');
      return null;
    }
    const uploadSlug = slug || (name ? generateSlug(name) : `temp-${Date.now()}`);
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const uniqueId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const path = `${uploadSlug}/${pathPrefix}-${uniqueId}.${ext}`;
    console.log(`[ProjectForm] Uploading ${pathPrefix} to path:`, path);

    const { error } = await withTimeout(
      supabase.storage.from('project-images').upload(path, file, { cacheControl: '3600', upsert: false })
    );
    if (error) {
      console.error(`[ProjectForm] Upload error (${pathPrefix}):`, error);
      // If auth error, try refreshing session once and retry
      if (error.message?.includes('not authorized') || error.message?.includes('JWT')) {
        try {
          const { data: { session: refreshed } } = await withTimeout(supabase.auth.refreshSession(), 10000);
          if (refreshed) {
            const retryPath = `${uploadSlug}/${pathPrefix}-${Date.now()}-retry.${ext}`;
            const { error: retryErr } = await withTimeout(
              supabase.storage.from('project-images').upload(retryPath, file, { cacheControl: '3600', upsert: false })
            );
            if (!retryErr) {
              const { data: urlData } = supabase.storage.from('project-images').getPublicUrl(retryPath);
              return urlData.publicUrl;
            }
          }
        } catch (refreshErr) {
          console.error('[ProjectForm] Session refresh failed:', refreshErr);
        }
      }
      toast.error(`Upload failed: ${error.message}`);
      return null;
    }
    const { data: urlData } = supabase.storage.from('project-images').getPublicUrl(path);
    console.log(`[ProjectForm] Upload success (${pathPrefix})`);
    return urlData.publicUrl;
  };

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Hero image must be under 5 MB'); return; }
    setHeroUploading(true);
    try {
      const url = await uploadImage(file, 'hero');
      if (url) {
        setHeroImages([url]);
        toast.success('Hero image uploaded!');
      }
    } catch (err: any) {
      console.error('[ProjectForm] Hero upload exception:', err);
      toast.error(`Upload failed: ${err?.message || 'Unknown error'}`);
    } finally {
      setHeroUploading(false);
      e.target.value = '';
    }
  };

  const handleBAUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number, type: 'before' | 'after') => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5 MB'); return; }
    const key = `${type}-${index}`;
    setBaUploading(key);
    try {
      const url = await uploadImage(file, `ba-${type}`);
      if (url) {
        const u = [...beforeAfterItems];
        u[index] = { ...u[index], [type === 'before' ? 'beforeImage' : 'afterImage']: url };
        setBeforeAfterItems(u);
        toast.success(`${type === 'before' ? 'Before' : 'After'} image uploaded!`);
      }
    } catch (err: any) {
      console.error(`[ProjectForm] BA ${type} upload exception:`, err);
      toast.error(`Upload failed: ${err?.message || 'Unknown error'}`);
    } finally {
      setBaUploading(null);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('[ProjectForm] handleSubmit called');
    if (saving) return;
    setSaving(true);

    try {
      // Refresh session before save — long uploads can expire the JWT
      let session;
      try {
        const { data } = await withTimeout(supabase.auth.getSession(), 10000);
        session = data.session;
      } catch {
        toast.error('Session check timed out. Please check your connection and retry.');
        setSaving(false);
        return;
      }
      
      if (!session) {
        toast.error('Session expired. Please sign in again and retry.');
        setSaving(false);
        return;
      }
      
      try {
        await withTimeout(supabase.auth.refreshSession(), 10000);
      } catch (err) {
        console.warn('[ProjectForm] Optional session refresh failed or timed out:', err);
      }
      // Validate incomplete before/after pairs before save
      const incompletePairs = beforeAfterItems.filter(i => (i.beforeImage && !i.afterImage) || (!i.beforeImage && i.afterImage));
      if (incompletePairs.length > 0) {
        toast.error(`${incompletePairs.length} before/after comparison(s) have only one image. Please upload both images or remove incomplete pairs.`);
        setSaving(false);
        return;
      }

      clearDraft();
      const softwareArr = softwareRecs.split(',').map((s) => s.trim()).filter(Boolean);
      const areaCoveredStr = areaValue ? `${areaValue} ${areaUnit}` : undefined;
      const gsdStr = gsdValue ? `${gsdValue} ${gsdUnit}` : undefined;
      const hasSummary = captureDate || areaCoveredStr || gsdStr || coordinateSystem || deliverables.length > 0;
      const hasNotes = notesCoordSystem || fileInstructions || softwareArr.length > 0 || additionalNotes;
      const hasContact = contactEmail || contactPhone || showApprovalButton;

      const emailList = allowedEmails
        .split(/[\n,]/)
        .map(e => e.trim().toLowerCase())
        .filter(Boolean);

      await onSave({
        name,
        slug,
        allowedEmails: emailList.length > 0 ? emailList : undefined,
        client: client || undefined,
        projectType: projectType || undefined,
        description: description || undefined,
        location: location || undefined,
        date: projectDate ? format(projectDate, 'MMMM yyyy') : undefined,
        driveLinks: {
          photos: drivePhotos || undefined,
          videos: driveVideos || undefined,
          reports: driveReports || undefined,
          downloads: driveDownloads || undefined,
        },
        summary: hasSummary
          ? {
              captureDate: captureDate ? format(captureDate, 'MMMM d, yyyy') : undefined,
              areaCovered: areaCoveredStr,
              gsd: gsdStr,
              coordinateSystem: coordinateSystem || undefined,
              deliverables: deliverables.length > 0 ? deliverables : undefined,
            }
          : undefined,
        heroImages: heroImages.length > 0 ? heroImages : undefined,
        youtubeVideoId: youtubeVideoId || undefined,
        vimeoId: vimeoId || undefined,
        videos: videoItems.length > 0 ? videoItems : undefined,
        orthomosaic: orthoEnabled && orthoCenterLat && orthoCenterLng
          ? {
              tileUrl: orthoTileUrl,
              centerLat: parseFloat(orthoCenterLat),
              centerLng: parseFloat(orthoCenterLng),
              zoom: parseInt(orthoZoom) || 14,
            }
          : undefined,
        beforeAfterItems: beforeAfterItems.filter(i => i.beforeImage && i.afterImage).length > 0
          ? beforeAfterItems.filter(i => i.beforeImage && i.afterImage)
          : undefined,
        virtualTourUrl: virtualTourUrl || undefined,
        gallery: undefined,
        uploadedImages: uploadedImages.length > 0 ? uploadedImages : undefined,
        notes: hasNotes
          ? {
              coordinateSystem: notesCoordSystem || undefined,
              fileInstructions: fileInstructions || undefined,
              softwareRecommendations: softwareArr.length > 0 ? softwareArr : undefined,
              additionalNotes: additionalNotes || undefined,
            }
          : undefined,
        contact: hasContact
          ? {
              email: contactEmail || undefined,
              phone: contactPhone || undefined,
              showApprovalButton: showApprovalButton || undefined,
            }
          : undefined,
      });
      console.log('[ProjectForm] Save completed successfully');
    } catch (err: any) {
      console.error('[ProjectForm] Save error:', err);
      toast.error(`Failed to save project: ${err?.message || 'Unknown error'}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle>{project ? 'Edit Project' : 'Create New Project'}</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Draft recovery banner */}
        {showDraftBanner && !isEditing && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-lg border border-primary/30 bg-primary/5 p-4">
            <p className="text-sm font-medium">You have unsaved draft progress — continue where you left off?</p>
            <div className="flex gap-2 shrink-0">
              <Button type="button" size="sm" onClick={restoreDraft}>Continue</Button>
              <Button type="button" size="sm" variant="outline" onClick={dismissDraft}>Start Fresh</Button>
            </div>
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Project Name *</Label>
              <Input id="name" value={name} onChange={(e) => handleNameChange(e.target.value)} placeholder="ABC Commercial Plaza" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">URL Slug *</Label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">/client/</span>
                <Input id="slug" value={slug} onChange={(e) => setSlug(generateSlug(e.target.value))} placeholder="abc-commercial-plaza" required />
              </div>
            </div>
          </div>

          {/* Allowed Client Emails */}
          <div className="space-y-2">
            <Label htmlFor="allowedEmails">Allowed Client Emails</Label>
            <Textarea
              id="allowedEmails"
              value={allowedEmails}
              onChange={(e) => setAllowedEmails(e.target.value)}
              placeholder="client@example.com&#10;another@example.com"
              rows={3}
              className="max-w-lg"
            />
            <p className="text-xs text-muted-foreground">
              One email per line or comma-separated. Only these Google accounts can access the project portal.
            </p>
          </div>

          {/* Project Details */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="client">Client Name</Label>
              <Input id="client" value={client} onChange={(e) => setClient(e.target.value)} placeholder="ABC Builders" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type</Label>
              <Input id="projectType" value={projectType} onChange={(e) => setProjectType(e.target.value)} placeholder="Weekly Progress Scan" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Houston, TX" />
            </div>
            <div className="space-y-2">
              <Label>Project Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn('w-full justify-start text-left font-normal', !projectDate && 'text-muted-foreground')}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {projectDate ? format(projectDate, 'MMMM yyyy') : 'Select month'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 z-[60]" align="start">
                  <Calendar mode="single" selected={projectDate} onSelect={setProjectDate} initialFocus className={cn('p-3 pointer-events-auto')} />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Brief description of the project..." rows={3} />
          </div>

          {/* Hidden file inputs — OUTSIDE accordion to ensure refs stay in DOM */}
          {/* Use stable max slots (20) so inputs are never re-created when items change */}
          <input id="hero-image-upload" type="file" accept="image/*" className="hidden" onChange={handleHeroUpload} />
          {Array.from({ length: 20 }, (_, i) => (
            <div key={`ba-inputs-${i}`} style={{ display: 'none' }}>
              <input id={`ba-before-${i}`} type="file" accept="image/*" onChange={(e) => handleBAUpload(e, i, 'before')} />
              <input id={`ba-after-${i}`} type="file" accept="image/*" onChange={(e) => handleBAUpload(e, i, 'after')} />
            </div>
          ))}

          {/* Expandable Sections */}
          <Accordion type="multiple" className="w-full">
            {/* Summary Panel */}
            <AccordionItem value="summary">
              <AccordionTrigger className="font-medium">Summary Panel</AccordionTrigger>
              <AccordionContent className="pt-2">
                <SummaryFields
                  captureDate={captureDate}
                  onCaptureDateChange={setCaptureDate}
                  areaValue={areaValue}
                  areaUnit={areaUnit}
                  onAreaValueChange={setAreaValue}
                  onAreaUnitChange={setAreaUnit}
                  gsdValue={gsdValue}
                  gsdUnit={gsdUnit}
                  onGsdValueChange={setGsdValue}
                  onGsdUnitChange={setGsdUnit}
                  coordinateSystem={coordinateSystem}
                  onCoordinateSystemChange={setCoordinateSystem}
                  selectedDeliverables={deliverables}
                  onDeliverablesChange={setDeliverables}
                />
              </AccordionContent>
            </AccordionItem>

            {/* Hero Image */}
            <AccordionItem value="heroImages">
              <AccordionTrigger className="font-medium">Hero Image</AccordionTrigger>
              <AccordionContent forceMount className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">
                  Upload a hero image for the project portal banner. <strong>Recommended:</strong> 1920×800px or wider (16:9 ratio), JPG/WebP, under 5 MB for fast loading.
                </p>
                {heroImages.length > 0 && (
                  <div className="space-y-2">
                    {heroImages.map((url, i) => (
                      <div key={i} className="relative group border rounded-md overflow-hidden">
                        <img src={url} alt={`Hero ${i + 1}`} className="w-full h-32 object-cover" />
                        <button
                          type="button"
                          onClick={() => setHeroImages(heroImages.filter((_, idx) => idx !== i))}
                          className="absolute top-2 right-2 bg-destructive/90 text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                {heroImages.length === 0 && !heroUploading && (
                  <div
                    className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors border-muted-foreground/25 hover:border-primary/50"
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); document.getElementById('hero-image-upload')?.click(); }}
                  >
                    <Image className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click to upload hero image</p>
                    <p className="text-xs text-muted-foreground mt-1">JPG, PNG, WebP — 1920×800px recommended, max 5 MB</p>
                  </div>
                )}
                {heroUploading && (
                  <div className="flex items-center gap-2 p-4 border rounded-lg bg-muted/30">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    <span className="text-sm">Uploading hero image...</span>
                  </div>
                )}
                {heroImages.length > 0 && (
                  <Button type="button" variant="outline" size="sm" onClick={(e) => { e.preventDefault(); e.stopPropagation(); document.getElementById('hero-image-upload')?.click(); }}>
                    <Upload className="h-4 w-4 mr-1" /> Replace Image
                  </Button>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="video">
              <AccordionTrigger className="font-medium">Videos</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">Add multiple YouTube or Vimeo videos.</p>
                {videoItems.map((v, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 border rounded-md">
                    <select
                      value={v.platform}
                      onChange={(e) => { const u = [...videoItems]; u[i] = { ...u[i], platform: e.target.value as 'youtube' | 'vimeo' }; setVideoItems(u); }}
                      className="px-2 py-1 border rounded text-sm bg-background"
                    >
                      <option value="youtube">YouTube</option>
                      <option value="vimeo">Vimeo</option>
                    </select>
                    <Input value={v.id} onChange={(e) => { const u = [...videoItems]; u[i] = { ...u[i], id: e.target.value }; setVideoItems(u); }} placeholder="Video ID" className="flex-1" />
                    <Input value={v.title || ''} onChange={(e) => { const u = [...videoItems]; u[i] = { ...u[i], title: e.target.value }; setVideoItems(u); }} placeholder="Title (optional)" className="flex-1" />
                    <Button type="button" variant="ghost" size="icon" onClick={() => setVideoItems(videoItems.filter((_, idx) => idx !== i))}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <div className="flex gap-2 items-end">
                  <select
                    value={newVideoPlatform}
                    onChange={(e) => setNewVideoPlatform(e.target.value as 'youtube' | 'vimeo')}
                    className="px-2 py-1 border rounded text-sm bg-background"
                  >
                    <option value="youtube">YouTube</option>
                    <option value="vimeo">Vimeo</option>
                  </select>
                  <Input value={newVideoId} onChange={(e) => setNewVideoId(e.target.value)} placeholder="Video ID" className="flex-1" />
                  <Input value={newVideoTitle} onChange={(e) => setNewVideoTitle(e.target.value)} placeholder="Title (optional)" className="flex-1" />
                  <Button type="button" variant="outline" onClick={() => {
                    if (newVideoId.trim()) {
                      setVideoItems([...videoItems, { platform: newVideoPlatform, id: newVideoId.trim(), title: newVideoTitle.trim() || undefined }]);
                      setNewVideoId('');
                      setNewVideoTitle('');
                    }
                  }}>
                    <Plus className="h-4 w-4 mr-1" /> Add
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Orthomosaic Viewer */}
            <AccordionItem value="orthomosaic">
              <AccordionTrigger className="font-medium">Orthomosaic Viewer</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <div className="flex items-center gap-3">
                  <Switch id="orthoEnabled" checked={orthoEnabled} onCheckedChange={setOrthoEnabled} />
                  <Label htmlFor="orthoEnabled">Enable orthomosaic map viewer</Label>
                </div>
                {orthoEnabled && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="orthoTileUrl">Tile URL</Label>
                      <Input id="orthoTileUrl" value={orthoTileUrl} onChange={(e) => setOrthoTileUrl(e.target.value)} placeholder="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      <p className="text-xs text-muted-foreground">Use your custom tile server URL or leave default for OpenStreetMap.</p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="orthoCenterLat">Center Latitude</Label>
                        <Input id="orthoCenterLat" type="number" step="any" value={orthoCenterLat} onChange={(e) => setOrthoCenterLat(e.target.value)} placeholder="29.7604" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="orthoCenterLng">Center Longitude</Label>
                        <Input id="orthoCenterLng" type="number" step="any" value={orthoCenterLng} onChange={(e) => setOrthoCenterLng(e.target.value)} placeholder="-95.3698" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="orthoZoom">Zoom Level</Label>
                        <Input id="orthoZoom" type="number" value={orthoZoom} onChange={(e) => setOrthoZoom(e.target.value)} placeholder="14" />
                      </div>
                    </div>
                  </>
                )}
              </AccordionContent>
            </AccordionItem>

            {/* Before/After Comparisons */}
            <AccordionItem value="beforeAfter">
              <AccordionTrigger className="font-medium">Before/After Comparisons</AccordionTrigger>
              <AccordionContent forceMount className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">
                  Upload before & after images for comparison sliders. <strong>Recommended:</strong> same dimensions for both images, 1920×1080px, JPG/WebP, under 5 MB each.
                </p>
                {beforeAfterItems.map((item, i) => (
                  <div key={i} className="p-3 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">Comparison {i + 1}</span>
                      <Button type="button" variant="ghost" size="icon" onClick={() => setBeforeAfterItems(beforeAfterItems.filter((_, idx) => idx !== i))}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {/* Before Image */}
                      <div className="space-y-2">
                        <Label className="text-xs">Before Image *</Label>
                        {item.beforeImage ? (
                          <div className="relative group border rounded-md overflow-hidden">
                            <img src={item.beforeImage} alt="Before" className="w-full h-24 object-cover" />
                            <button type="button" onClick={() => { const u = [...beforeAfterItems]; u[i] = { ...u[i], beforeImage: '' }; setBeforeAfterItems(u); }}
                              className="absolute top-1 right-1 bg-destructive/90 text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ) : baUploading === `before-${i}` ? (
                          <div className="flex items-center gap-2 p-4 border rounded-lg bg-muted/30">
                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                            <span className="text-xs">Uploading...</span>
                          </div>
                        ) : (
                          <div
                            className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors border-muted-foreground/25 hover:border-primary/50"
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); document.getElementById(`ba-before-${i}`)?.click(); }}
                          >
                            <Upload className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
                            <p className="text-xs text-muted-foreground">Upload before image</p>
                          </div>
                        )}
                      </div>
                      {/* After Image */}
                      <div className="space-y-2">
                        <Label className="text-xs">After Image *</Label>
                        {item.afterImage ? (
                          <div className="relative group border rounded-md overflow-hidden">
                            <img src={item.afterImage} alt="After" className="w-full h-24 object-cover" />
                            <button type="button" onClick={() => { const u = [...beforeAfterItems]; u[i] = { ...u[i], afterImage: '' }; setBeforeAfterItems(u); }}
                              className="absolute top-1 right-1 bg-destructive/90 text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ) : baUploading === `after-${i}` ? (
                          <div className="flex items-center gap-2 p-4 border rounded-lg bg-muted/30">
                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                            <span className="text-xs">Uploading...</span>
                          </div>
                        ) : (
                          <div
                            className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors border-muted-foreground/25 hover:border-primary/50"
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); document.getElementById(`ba-after-${i}`)?.click(); }}
                          >
                            <Upload className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
                            <p className="text-xs text-muted-foreground">Upload after image</p>
                          </div>
                        )}
                      </div>
                      {/* Labels */}
                      <Input value={item.beforeLabel || ''} onChange={(e) => { const u = [...beforeAfterItems]; u[i] = { ...u[i], beforeLabel: e.target.value }; setBeforeAfterItems(u); }} placeholder="Before Label (e.g. Phase 1)" />
                      <Input value={item.afterLabel || ''} onChange={(e) => { const u = [...beforeAfterItems]; u[i] = { ...u[i], afterLabel: e.target.value }; setBeforeAfterItems(u); }} placeholder="After Label (e.g. Phase 2)" />
                      {/* Date Pickers */}
                      <div className="space-y-1">
                        <Label className="text-xs">Before Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className={cn('w-full justify-start text-left font-normal text-sm', !item.beforeDate && 'text-muted-foreground')}>
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {item.beforeDate || 'Pick date'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0 z-[60]" align="start">
                            <Calendar mode="single" selected={tryParseDate(item.beforeDate)} onSelect={(d) => { const u = [...beforeAfterItems]; u[i] = { ...u[i], beforeDate: d ? format(d, 'MMM yyyy') : '' }; setBeforeAfterItems(u); }} initialFocus className={cn('p-3 pointer-events-auto')} />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">After Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className={cn('w-full justify-start text-left font-normal text-sm', !item.afterDate && 'text-muted-foreground')}>
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {item.afterDate || 'Pick date'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0 z-[60]" align="start">
                            <Calendar mode="single" selected={tryParseDate(item.afterDate)} onSelect={(d) => { const u = [...beforeAfterItems]; u[i] = { ...u[i], afterDate: d ? format(d, 'MMM yyyy') : '' }; setBeforeAfterItems(u); }} initialFocus className={cn('p-3 pointer-events-auto')} />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={() => setBeforeAfterItems([...beforeAfterItems, { beforeImage: '', afterImage: '', beforeLabel: 'Before', afterLabel: 'After' }])}>
                  <Plus className="h-4 w-4 mr-1" /> Add Comparison
                </Button>
              </AccordionContent>
            </AccordionItem>

            {/* Virtual Tour */}
            <AccordionItem value="virtualTour">
              <AccordionTrigger className="font-medium">Virtual Tour</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label htmlFor="virtualTourUrl">Virtual Tour Embed URL</Label>
                  <Input id="virtualTourUrl" value={virtualTourUrl} onChange={(e) => setVirtualTourUrl(e.target.value)} placeholder="https://my.matterport.com/show/?m=..." />
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Image Upload (Cloud Storage) */}
            <AccordionItem value="imageUpload">
              <AccordionTrigger className="font-medium">Upload Project Images</AccordionTrigger>
              <AccordionContent forceMount className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">Upload images directly (50 MB limit per project). Auto-categorized by filename.</p>
                <ImageUploader
                  projectSlug={slug || 'new-project'}
                  existingImages={uploadedImages}
                  onImagesChange={setUploadedImages}
                />
              </AccordionContent>
            </AccordionItem>

            {/* Google Drive Links */}
            <AccordionItem value="driveLinks">
              <AccordionTrigger className="font-medium">Google Drive Links</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">Links to Google Drive folders for deliverables.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="drivePhotos">Photos Folder</Label>
                    <Input id="drivePhotos" value={drivePhotos} onChange={(e) => setDrivePhotos(e.target.value)} placeholder="https://drive.google.com/..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="driveVideos">Videos Folder</Label>
                    <Input id="driveVideos" value={driveVideos} onChange={(e) => setDriveVideos(e.target.value)} placeholder="https://drive.google.com/..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="driveReports">Reports Folder</Label>
                    <Input id="driveReports" value={driveReports} onChange={(e) => setDriveReports(e.target.value)} placeholder="https://drive.google.com/..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="driveDownloads">Downloads Folder</Label>
                    <Input id="driveDownloads" value={driveDownloads} onChange={(e) => setDriveDownloads(e.target.value)} placeholder="https://drive.google.com/..." />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Notes */}
            <AccordionItem value="notes">
              <AccordionTrigger className="font-medium">Technical Notes (pre-filled)</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">Pre-populated with standard values. Edit as needed per project.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="notesCoordSystem">Coordinate System (detailed)</Label>
                    <Input id="notesCoordSystem" value={notesCoordSystem} onChange={(e) => setNotesCoordSystem(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="softwareRecs">Software Recommendations</Label>
                    <Input id="softwareRecs" value={softwareRecs} onChange={(e) => setSoftwareRecs(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fileInstructions">File Instructions</Label>
                  <Textarea id="fileInstructions" value={fileInstructions} onChange={(e) => setFileInstructions(e.target.value)} rows={2} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="additionalNotes">Additional Notes</Label>
                  <Textarea id="additionalNotes" value={additionalNotes} onChange={(e) => setAdditionalNotes(e.target.value)} rows={2} />
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Contact */}
            <AccordionItem value="contact">
              <AccordionTrigger className="font-medium">Contact & Support (pre-filled)</AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">Pre-populated with company defaults. Override per project if needed.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Support Email</Label>
                    <Input id="contactEmail" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Support Phone</Label>
                    <Input id="contactPhone" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Switch id="showApprovalButton" checked={showApprovalButton} onCheckedChange={setShowApprovalButton} />
                  <Label htmlFor="showApprovalButton">Show approval button on portal</Label>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={() => {
              const hasData = name || client || description || location || heroImages.length > 0 || uploadedImages.length > 0;
              if (hasData && !isEditing) {
                if (!window.confirm('You have unsaved changes. Are you sure?')) return;
              }
              clearDraft();
              onCancel();
            }}>
              <X className="h-4 w-4 mr-2" /> Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
              {saving ? 'Saving...' : (project ? 'Save Changes' : 'Create Project')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProjectForm;
