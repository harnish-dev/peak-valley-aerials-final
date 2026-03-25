
-- Create project_allowed_emails table
CREATE TABLE public.project_allowed_emails (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.client_projects(id) ON DELETE CASCADE,
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (project_id, email)
);

-- Enable RLS
ALTER TABLE public.project_allowed_emails ENABLE ROW LEVEL SECURITY;

-- Only admins can manage allowed emails
CREATE POLICY "Admins can manage allowed emails"
ON public.project_allowed_emails
FOR ALL
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Drop password_hash column from client_projects
ALTER TABLE public.client_projects DROP COLUMN IF EXISTS password_hash;

-- Drop portal_access_tokens table
DROP TABLE IF EXISTS public.portal_access_tokens;

-- Drop cleanup_expired_tokens function
DROP FUNCTION IF EXISTS public.cleanup_expired_tokens();

-- Tighten client_projects public SELECT: remove old permissive policy, add restricted one
DROP POLICY IF EXISTS "Public can read projects by slug" ON public.client_projects;
