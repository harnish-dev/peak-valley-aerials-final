-- Fix 1: Restrict password_hash exposure by revoking direct table access
-- Drop the permissive SELECT policy that exposes password_hash
DROP POLICY IF EXISTS "Anyone can view project existence" ON public.client_projects;

-- Create a restrictive policy that only allows admin access to the full table
CREATE POLICY "Only admins can access full project data"
ON public.client_projects FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- Ensure the secure view is accessible to everyone (already exists, just ensure grants)
GRANT SELECT ON public.client_projects_public TO anon, authenticated;

-- Fix 3: Create rate limiting table for portal authentication attempts
CREATE TABLE IF NOT EXISTS public.portal_auth_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_slug TEXT NOT NULL,
    ip_address TEXT NOT NULL,
    attempt_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    successful BOOLEAN DEFAULT false
);

-- Enable RLS on rate limiting table
ALTER TABLE public.portal_auth_attempts ENABLE ROW LEVEL SECURITY;

-- Only service role should access this table (edge function uses service role)
-- No public policies needed - edge function uses service role key

-- Create index for efficient rate limit queries
CREATE INDEX IF NOT EXISTS idx_portal_auth_attempts_lookup 
ON public.portal_auth_attempts (project_slug, ip_address, attempt_time);

-- Create cleanup function for old attempts (keep only last 24 hours)
CREATE OR REPLACE FUNCTION public.cleanup_old_auth_attempts()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    DELETE FROM public.portal_auth_attempts 
    WHERE attempt_time < now() - interval '24 hours';
END;
$$;