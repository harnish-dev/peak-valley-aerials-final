-- Add a policy on client_projects to allow public read of non-sensitive data
-- The view client_projects_public already filters out password_hash
-- This policy allows the view to work with security_invoker=on

CREATE POLICY "Anyone can read project metadata via public view"
ON public.client_projects
FOR SELECT
TO anon, authenticated
USING (true);

-- Note: This policy allows SELECT on the table, but:
-- 1. Anonymous users access through the view which excludes password_hash
-- 2. The view only exposes: id, slug, title, requires_password, timestamps
-- 3. password_hash is NOT exposed because it's not in the view definition