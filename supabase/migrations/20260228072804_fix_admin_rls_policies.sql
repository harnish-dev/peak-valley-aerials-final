-- ============================================================
-- Fix admin RLS policies to use admin_whitelist table check
-- ============================================================
-- The previous migration used auth.role() = 'authenticated' for all
-- admin tables, which allowed ANY Google-authenticated user to
-- modify content. This migration locks down all admin tables so
-- only emails present in admin_whitelist can write/delete.

-- 1. Create a SECURITY DEFINER function that checks admin_whitelist.
--    SECURITY DEFINER bypasses admin_whitelist's own RLS so it can
--    read all rows (not just the caller's own row).
CREATE OR REPLACE FUNCTION public.is_admin_by_whitelist()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_whitelist
    WHERE lower(email) = lower(auth.jwt() ->> 'email')
  )
$$;

-- 2. client_projects — replace permissive policy with admin-only
DROP POLICY IF EXISTS "authenticated users manage client projects" ON public.client_projects;
CREATE POLICY "admins manage client projects"
  ON public.client_projects FOR ALL
  TO authenticated
  USING (public.is_admin_by_whitelist())
  WITH CHECK (public.is_admin_by_whitelist());

-- 3. project_allowed_emails — admin-only
DROP POLICY IF EXISTS "authenticated users manage allowed emails" ON public.project_allowed_emails;
CREATE POLICY "admins manage allowed emails"
  ON public.project_allowed_emails FOR ALL
  TO authenticated
  USING (public.is_admin_by_whitelist())
  WITH CHECK (public.is_admin_by_whitelist());

-- 4. blog_posts — fix admin write policy; keep existing public-read policy
DROP POLICY IF EXISTS "authenticated users manage blog" ON public.blog_posts;
CREATE POLICY "admins manage blog"
  ON public.blog_posts FOR ALL
  TO authenticated
  USING (public.is_admin_by_whitelist())
  WITH CHECK (public.is_admin_by_whitelist());

-- 5. portfolio_projects — fix admin write policy; keep existing public-read policy
DROP POLICY IF EXISTS "authenticated users manage portfolio" ON public.portfolio_projects;
CREATE POLICY "admins manage portfolio"
  ON public.portfolio_projects FOR ALL
  TO authenticated
  USING (public.is_admin_by_whitelist())
  WITH CHECK (public.is_admin_by_whitelist());
