import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface PageContent {
  id: string;
  page_slug: string;
  hero_heading: string | null;
  hero_subheading: string | null;
  meta_title: string | null;
  meta_description: string | null;
  sections: Record<string, string>;
  updated_at: string;
}

const DB_TIMEOUT_MS = 30000;
function withTimeout(thenable: PromiseLike<any>, ms: number = DB_TIMEOUT_MS): Promise<any> {
  const promise = Promise.resolve(thenable);
  return Promise.race([
    promise,
    new Promise<any>((_, reject) => setTimeout(() => reject(new Error(`Operation timed out after ${ms / 1000}s`)), ms)),
  ]);
}

export function usePageContent(slug: string) {
  return useQuery({
    queryKey: ['page-content', slug],
    queryFn: async () => {
      const { data, error } = await withTimeout(
        supabase.from('page_content').select('*').eq('page_slug', slug).maybeSingle()
      );
      if (error) throw error;
      if (data) {
        return { ...data, sections: (data.sections as Record<string, string>) ?? {} } as PageContent;
      }
      return null;
    },
    staleTime: 5 * 60 * 1000,
  });
}

/** Helper to get a section value with fallback */
export function useSection(pageData: PageContent | null | undefined, key: string, fallback: string): string {
  return pageData?.sections?.[key] || fallback;
}

export function useAllPageContent() {
  return useQuery({
    queryKey: ['page-content', 'all'],
    queryFn: async () => {
      const { data, error } = await withTimeout(
        supabase.from('page_content').select('*').order('page_slug')
      );
      if (error) throw error;
      return (data ?? []).map((d: any) => ({ ...d, sections: (d.sections as Record<string, string>) ?? {} })) as PageContent[];
    },
  });
}

export function useUpdatePageContent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<PageContent> & { id: string }) => {
      const { data, error } = await withTimeout(
        supabase.from('page_content').update(updates).eq('id', id).select().single()
      );
      if (error) throw error;
      return data as unknown as PageContent;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['page-content'] });
    },
  });
}
