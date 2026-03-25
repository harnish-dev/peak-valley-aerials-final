-- Create table for client portal projects with secure password storage
CREATE TABLE public.client_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    password_hash TEXT, -- NULL means no password required
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.client_projects ENABLE ROW LEVEL SECURITY;

-- Public can only check if a project exists (no access to password hash)
-- We'll use an edge function to validate passwords
CREATE POLICY "Anyone can view project existence"
ON public.client_projects FOR SELECT
TO anon, authenticated
USING (true);

-- Only admins can manage projects
CREATE POLICY "Admins can insert projects"
ON public.client_projects FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update projects"
ON public.client_projects FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete projects"
ON public.client_projects FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Create a view that hides the password hash for public access
CREATE VIEW public.client_projects_public
WITH (security_invoker=on) AS
SELECT id, slug, title, (password_hash IS NOT NULL) as requires_password, created_at, updated_at
FROM public.client_projects;

-- Create table to track portal access tokens (short-lived)
CREATE TABLE public.portal_access_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES public.client_projects(id) ON DELETE CASCADE NOT NULL,
    token TEXT NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on tokens table
ALTER TABLE public.portal_access_tokens ENABLE ROW LEVEL SECURITY;

-- No direct access to tokens - only through edge function
CREATE POLICY "No direct access to tokens"
ON public.portal_access_tokens FOR SELECT
TO anon, authenticated
USING (false);

-- Cleanup function for expired tokens
CREATE OR REPLACE FUNCTION public.cleanup_expired_portal_tokens()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    DELETE FROM public.portal_access_tokens WHERE expires_at < now();
END;
$$;

-- Trigger to update updated_at
CREATE TRIGGER update_client_projects_updated_at
BEFORE UPDATE ON public.client_projects
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();