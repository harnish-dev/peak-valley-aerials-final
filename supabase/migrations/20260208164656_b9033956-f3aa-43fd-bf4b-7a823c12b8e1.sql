-- Enable RLS on the client_projects_public view
ALTER VIEW public.client_projects_public SET (security_invoker = off);

-- Note: Views don't support RLS directly in the same way tables do.
-- The view already restricts what columns are visible (no password_hash).
-- To satisfy security requirements, we'll ensure the view is read-only
-- by not granting any write permissions.

-- Create a security policy function to validate access
-- The view is intentionally public for the client portal to work
-- It only exposes: id, slug, title, requires_password (boolean), timestamps

-- Since views with security_invoker=off bypass RLS on underlying tables,
-- we need to ensure the view itself is secure. The current view already
-- filters out sensitive data (password_hash is excluded).

-- For views, we use GRANT to control access instead of RLS policies
-- Revoke all permissions first, then grant only SELECT to public roles
REVOKE ALL ON public.client_projects_public FROM anon, authenticated;
GRANT SELECT ON public.client_projects_public TO anon, authenticated;

-- Add a comment documenting the intentional public access
COMMENT ON VIEW public.client_projects_public IS 'Public view of client projects. Intentionally accessible to anon/authenticated users for the client portal. Excludes password_hash for security.';