import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';

const DB_TIMEOUT_MS = 30000; // 30s — generous for large config payloads

function withDbTimeout<T>(thenable: PromiseLike<T>, label: string, ms: number = DB_TIMEOUT_MS): Promise<T> {
  const promise = Promise.resolve(thenable);
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out after ${ms / 1000}s`)), ms)
    ),
  ]);
}

export interface ProjectConfig {
  id: string;
  slug: string;
  name: string;
  client?: string;
  projectType?: string;
  description?: string;
  location?: string;
  date?: string;
  driveLinks?: {
    photos?: string;
    videos?: string;
    reports?: string;
    downloads?: string;
  };
  summary?: {
    captureDate?: string;
    areaCovered?: string;
    gsd?: string;
    coordinateSystem?: string;
    deliverables?: string[];
  };
  heroImages?: string[];
  youtubeVideoId?: string;
  vimeoId?: string;
  videos?: { platform: 'youtube' | 'vimeo'; id: string; title?: string }[];
  orthomosaic?: {
    tileUrl: string;
    centerLat: number;
    centerLng: number;
    zoom?: number;
    maxZoom?: number;
  };
  beforeAfter?: {
    beforeImage: string;
    afterImage: string;
    beforeLabel?: string;
    afterLabel?: string;
    beforeDate?: string;
    afterDate?: string;
  };
  beforeAfterItems?: {
    beforeImage: string;
    afterImage: string;
    beforeLabel?: string;
    afterLabel?: string;
    beforeDate?: string;
    afterDate?: string;
  }[];
  virtualTourUrl?: string;
  gallery?: { src: string; caption?: string; category?: string }[];
  uploadedImages?: { url: string; name: string; size: number; category: string }[];
  notes?: {
    coordinateSystem?: string;
    fileInstructions?: string;
    softwareRecommendations?: string[];
    additionalNotes?: string;
  };
  contact?: {
    email?: string;
    phone?: string;
    showApprovalButton?: boolean;
  };
  allowedEmails?: string[];
  createdAt: string;
  updatedAt: string;
}

interface UseProjectStorageReturn {
  projects: ProjectConfig[];
  isLoading: boolean;
  error: string | null;
  createProject: (project: Omit<ProjectConfig, 'id' | 'createdAt' | 'updatedAt'>) => Promise<ProjectConfig | null>;
  updateProject: (id: string, updates: Partial<ProjectConfig>) => Promise<ProjectConfig | null>;
  deleteProject: (id: string) => Promise<boolean>;
  getProject: (idOrSlug: string) => ProjectConfig | null;
  getProjectBySlug: (slug: string) => ProjectConfig | null;
  refetch: () => Promise<void>;
}

const generateSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Convert DB row to ProjectConfig
const rowToConfig = (row: any, allowedEmails?: string[]): ProjectConfig => {
  const config = (row.config || {}) as Record<string, any>;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    client: row.client || undefined,
    projectType: row.project_type || undefined,
    description: row.description || undefined,
    location: row.location || undefined,
    date: row.date || undefined,
    driveLinks: config.driveLinks,
    summary: config.summary,
    heroImages: config.heroImages,
    youtubeVideoId: config.youtubeVideoId,
    vimeoId: config.vimeoId,
    videos: config.videos,
    orthomosaic: config.orthomosaic,
    beforeAfter: config.beforeAfter,
    beforeAfterItems: config.beforeAfterItems,
    virtualTourUrl: config.virtualTourUrl,
    gallery: config.gallery,
    uploadedImages: config.uploadedImages,
    notes: config.notes,
    contact: config.contact,
    allowedEmails: allowedEmails,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
};

export const useProjectStorage = ({ enabled = true }: { enabled?: boolean } = {}): UseProjectStorageReturn => {
  const [projects, setProjects] = useState<ProjectConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    try {
      setError(null);

      // Wait for auth session before querying — RLS depends on is_admin()
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setIsLoading(false);
        return;
      }

      const { data: rows, error: queryError } = await withDbTimeout(
        supabase.from('client_projects').select('*').order('created_at', { ascending: false }),
        'Fetch projects'
      );

      if (queryError) {
        setError(`Failed to load projects: ${queryError.message} (Code: ${queryError.code})`);
        setIsLoading(false);
        return;
      }

      // Don't show error for empty projects — it's a valid state

      // Fetch allowed emails for all projects
      const { data: emailRows } = await supabase
        .from('project_allowed_emails')
        .select('project_id, email');

      const emailMap: Record<string, string[]> = {};
      (emailRows || []).forEach((r: any) => {
        if (!emailMap[r.project_id]) emailMap[r.project_id] = [];
        emailMap[r.project_id].push(r.email);
      });

      const configs = (rows || []).map((row: any) =>
        rowToConfig(row, emailMap[row.id] || [])
      );
      setProjects(configs);
    } catch (err: any) {
      console.error('Failed to load projects:', err);
      setError(`Failed to load projects: ${err?.message || 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    fetchProjects();

    // Debounce auth-triggered fetches: SIGNED_IN and TOKEN_REFRESHED often
    // fire back-to-back, causing duplicate concurrent queries.
    let authFetchTimer: ReturnType<typeof setTimeout> | null = null;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        if (authFetchTimer) clearTimeout(authFetchTimer);
        authFetchTimer = setTimeout(() => {
          fetchProjects();
          authFetchTimer = null;
        }, 500);
      }
    });

    return () => {
      subscription.unsubscribe();
      if (authFetchTimer) clearTimeout(authFetchTimer);
    };
  }, [fetchProjects, enabled]);

  const createProject = useCallback(async (
    project: Omit<ProjectConfig, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<ProjectConfig | null> => {
    try {
      const slug = project.slug || generateSlug(project.name);
      const { driveLinks, summary, heroImages, youtubeVideoId, vimeoId, videos, orthomosaic, beforeAfter, beforeAfterItems, virtualTourUrl, gallery, uploadedImages, notes, contact } = project;
      const config = { driveLinks, summary, heroImages, youtubeVideoId, vimeoId, videos, orthomosaic, beforeAfter, beforeAfterItems, virtualTourUrl, gallery, uploadedImages, notes, contact } as unknown as Json;

      console.log('[useProjectStorage] Creating project:', slug);
      const { data: row, error } = await withDbTimeout(
        supabase.from('client_projects').insert({
          slug,
          name: project.name,
          client: project.client || null,
          project_type: project.projectType || null,
          description: project.description || null,
          location: project.location || null,
          date: project.date || null,
          config,
        }).select().single(),
        'Insert project'
      );

      if (error) {
        console.error('[useProjectStorage] Insert error:', error);
        throw error;
      }
      console.log('[useProjectStorage] Project created:', row.id);

      // Insert allowed emails (non-blocking — don't let this block save)
      const emails = project.allowedEmails || [];
      if (emails.length > 0) {
        try {
          const emailRows = emails.map(email => ({
            project_id: row.id,
            email: email.toLowerCase().trim(),
          }));
          await withDbTimeout(
            supabase.from('project_allowed_emails').insert(emailRows),
            'Insert allowed emails'
          );
        } catch (emailErr) {
          console.warn('[useProjectStorage] Failed to insert allowed emails (non-fatal):', emailErr);
        }
      }

      // Auto-notify (non-blocking — don't let this block save)
      if (emails.length > 0) {
        try {
          const notifRows = emails.map(email => ({
            project_id: row.id,
            type: 'project_created',
            message: `Your project "${project.name}" has been created. Access your portal at /client/${slug}`,
            client_email: email.toLowerCase().trim(),
          }));
          await withDbTimeout(
            supabase.from('notifications').insert(notifRows),
            'Insert notifications'
          );
        } catch (notifErr) {
          console.warn('[useProjectStorage] Failed to insert notifications (non-fatal):', notifErr);
        }
      }

      // Refresh project list (non-blocking)
      fetchProjects().catch(err => console.warn('[useProjectStorage] Post-create refetch failed:', err));
      return rowToConfig(row, emails);
    } catch (err: any) {
      const msg = err?.message || 'Unknown error';
      console.error('Failed to create project:', msg, err);
      setError(`Failed to create project: ${msg}`);
      throw err; // bubble up so caller gets real error
    }
  }, [fetchProjects]);

  const updateProject = useCallback(async (
    id: string,
    updates: Partial<ProjectConfig>
  ): Promise<ProjectConfig | null> => {
    try {
      // Build config from updates
      let existingProject = projects.find(p => p.id === id);
      
      // If not in local state (e.g. after a recent create), fetch from DB to prevent race condition
      if (!existingProject) {
        console.warn('[useProjectStorage] Project not in local state. Fetching from DB for update:', id);
        const { data: oldRow, error: fetchErr } = await withDbTimeout(
          supabase.from('client_projects').select('*').eq('id', id).single(),
          'Fetch existing project'
        );
        if (fetchErr || !oldRow) throw new Error(`Project ${id} not found in DB`);
        existingProject = rowToConfig(oldRow);
      }

      const merged = { ...existingProject, ...updates };
      const { driveLinks, summary, heroImages, youtubeVideoId, vimeoId, videos, orthomosaic, beforeAfter, beforeAfterItems, virtualTourUrl, gallery, uploadedImages, notes, contact } = merged;
      const config = { driveLinks, summary, heroImages, youtubeVideoId, vimeoId, videos, orthomosaic, beforeAfter, beforeAfterItems, virtualTourUrl, gallery, uploadedImages, notes, contact } as unknown as Json;

      console.log('[useProjectStorage] Updating project:', id);
      const { data: row, error } = await withDbTimeout(
        supabase.from('client_projects').update({
          name: merged.name,
          slug: merged.slug,
          client: merged.client || null,
          project_type: merged.projectType || null,
          description: merged.description || null,
          location: merged.location || null,
          date: merged.date || null,
          config,
        }).eq('id', id).select().single(),
        'Update project'
      );

      if (error) {
        console.error('[useProjectStorage] Update error:', error);
        throw error;
      }
      console.log('[useProjectStorage] Project updated:', id);

      // Sync allowed emails (non-blocking)
      if (updates.allowedEmails !== undefined) {
        try {
          await withDbTimeout(
            supabase.from('project_allowed_emails').delete().eq('project_id', id),
            'Delete old emails'
          );
          const emails = updates.allowedEmails || [];
          if (emails.length > 0) {
            const emailRows = emails.map(email => ({
              project_id: id,
              email: email.toLowerCase().trim(),
            }));
            await withDbTimeout(
              supabase.from('project_allowed_emails').insert(emailRows),
              'Insert new emails'
            );
          }
        } catch (emailErr) {
          console.warn('[useProjectStorage] Failed to sync emails (non-fatal):', emailErr);
        }
      }

      fetchProjects().catch(err => console.warn('[useProjectStorage] Post-update refetch failed:', err));
      return rowToConfig(row, updates.allowedEmails || existingProject.allowedEmails);
    } catch (err: any) {
      const msg = err?.message || 'Unknown error';
      console.error('Failed to update project:', msg, err);
      setError(`Failed to update project: ${msg}`);
      throw err; // bubble up so caller gets real error
    }
  }, [projects, fetchProjects]);

  const deleteProject = useCallback(async (id: string): Promise<boolean> => {
    try {
      const { error } = await withDbTimeout(
        supabase.from('client_projects').delete().eq('id', id),
        'Delete project'
      );

      if (error) throw error;
      fetchProjects().catch(err => console.warn('[useProjectStorage] Post-delete refetch failed:', err));
      return true;
    } catch (err: any) {
      console.error('Failed to delete project:', err);
      setError(`Failed to delete project: ${err?.message || 'Unknown error'}`);
      return false;
    }
  }, [fetchProjects]);

  const getProject = useCallback((idOrSlug: string): ProjectConfig | null => {
    return projects.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null;
  }, [projects]);

  const getProjectBySlug = useCallback((slug: string): ProjectConfig | null => {
    return projects.find((p) => p.slug === slug) || null;
  }, [projects]);

  return {
    projects,
    isLoading,
    error,
    createProject,
    updateProject,
    deleteProject,
    getProject,
    getProjectBySlug,
    refetch: fetchProjects,
  };
};
