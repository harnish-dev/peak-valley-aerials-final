
-- 1. user_roles: drop existing restrictive SELECT, replace with authenticated-only
DROP POLICY IF EXISTS "Admins can read roles" ON public.user_roles;

CREATE POLICY "Authenticated users can read own role"
ON public.user_roles
FOR SELECT
TO authenticated
USING (user_id = auth.uid());

-- Admin management policies for user_roles
CREATE POLICY "Admins can manage roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 2. client_projects: drop existing policy, replace with authenticated-only
DROP POLICY IF EXISTS "Admins can manage projects" ON public.client_projects;

CREATE POLICY "Authenticated can read projects"
ON public.client_projects
FOR SELECT
TO authenticated
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can insert projects"
ON public.client_projects
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update projects"
ON public.client_projects
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete projects"
ON public.client_projects
FOR DELETE
TO authenticated
USING (public.is_admin());

-- 3. project_allowed_emails: drop existing policy, replace with authenticated admin-only
DROP POLICY IF EXISTS "Admins can manage allowed emails" ON public.project_allowed_emails;

CREATE POLICY "Admins can manage allowed emails"
ON public.project_allowed_emails
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());
