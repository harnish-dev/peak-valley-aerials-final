
-- 1. Create is_admin_by_whitelist function
CREATE OR REPLACE FUNCTION public.is_admin_by_whitelist()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = 'public'
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_whitelist
    WHERE lower(email) = lower(auth.jwt() ->> 'email')
  )
$$;

-- 2. Fix notifications INSERT policy
DROP POLICY IF EXISTS "authenticated users can insert notifications" ON public.notifications;
CREATE POLICY "scoped users can insert notifications"
ON public.notifications
FOR INSERT
TO authenticated
WITH CHECK (
  public.is_admin_by_whitelist()
  OR (
    project_id IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM public.project_allowed_emails pae
      WHERE pae.project_id = notifications.project_id
      AND lower(pae.email) = lower(auth.jwt() ->> 'email')
    )
  )
);

-- 3. client_projects: admin-only
DROP POLICY IF EXISTS "authenticated users manage client projects" ON public.client_projects;
DROP POLICY IF EXISTS "admins manage client projects" ON public.client_projects;
CREATE POLICY "admins manage client projects"
ON public.client_projects FOR ALL
TO authenticated
USING (public.is_admin_by_whitelist())
WITH CHECK (public.is_admin_by_whitelist());

-- 4. project_allowed_emails: admin-only
DROP POLICY IF EXISTS "authenticated users manage allowed emails" ON public.project_allowed_emails;
DROP POLICY IF EXISTS "admins manage allowed emails" ON public.project_allowed_emails;
CREATE POLICY "admins manage allowed emails"
ON public.project_allowed_emails FOR ALL
TO authenticated
USING (public.is_admin_by_whitelist())
WITH CHECK (public.is_admin_by_whitelist());

-- 5. blog_posts: admin-only write
DROP POLICY IF EXISTS "authenticated users manage blog" ON public.blog_posts;
DROP POLICY IF EXISTS "admins manage blog" ON public.blog_posts;
CREATE POLICY "admins manage blog"
ON public.blog_posts FOR ALL
TO authenticated
USING (public.is_admin_by_whitelist())
WITH CHECK (public.is_admin_by_whitelist());

-- 6. portfolio_projects: admin-only write
DROP POLICY IF EXISTS "authenticated users manage portfolio" ON public.portfolio_projects;
DROP POLICY IF EXISTS "admins manage portfolio" ON public.portfolio_projects;
CREATE POLICY "admins manage portfolio"
ON public.portfolio_projects FOR ALL
TO authenticated
USING (public.is_admin_by_whitelist())
WITH CHECK (public.is_admin_by_whitelist());

-- 7. Fix handle_updated_at search_path
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = 'public'
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 8. Drop orphaned user_roles and old functions
DROP POLICY IF EXISTS "Users can read their own roles" ON public.user_roles;
DROP TABLE IF EXISTS public.user_roles CASCADE;
DROP FUNCTION IF EXISTS public.is_admin() CASCADE;
DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role) CASCADE;
DROP FUNCTION IF EXISTS public.auto_assign_admin_role() CASCADE;
DROP TYPE IF EXISTS public.app_role CASCADE;
