
-- Fix portfolio_projects: drop restrictive policy and recreate as permissive
DROP POLICY IF EXISTS "public can read published portfolio" ON public.portfolio_projects;
CREATE POLICY "public can read published portfolio"
  ON public.portfolio_projects
  FOR SELECT
  TO anon, authenticated
  USING (published = true);

-- Fix blog_posts: drop restrictive policy and recreate as permissive
DROP POLICY IF EXISTS "public can read published blogs" ON public.blog_posts;
CREATE POLICY "public can read published blogs"
  ON public.blog_posts
  FOR SELECT
  TO anon, authenticated
  USING (published = true);
