
-- ============================================
-- FRESH START — Clean schema for Peak Valley Aerials
-- ============================================

-- Drop existing tables and policies to start clean
DROP TABLE IF EXISTS public.project_allowed_emails CASCADE;
DROP TABLE IF EXISTS public.client_projects CASCADE;
DROP TABLE IF EXISTS public.user_roles CASCADE;

-- 1. Admin whitelist table
CREATE TABLE IF NOT EXISTS public.admin_whitelist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_whitelist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "check own email"
ON public.admin_whitelist
FOR SELECT
TO authenticated
USING (lower(email) = lower(auth.jwt() ->> 'email'));

INSERT INTO public.admin_whitelist (email) VALUES
  ('harnish@apexranker.com'),
  ('project@apexranker.com')
ON CONFLICT (email) DO NOTHING;


-- 2. Client projects table
CREATE TABLE public.client_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  client text,
  project_type text,
  description text,
  location text,
  date text,
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.client_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins can do everything with projects"
ON public.client_projects FOR ALL
TO authenticated
USING (true) WITH CHECK (true);


-- 3. Client project allowed emails
CREATE TABLE public.project_allowed_emails (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.client_projects(id) ON DELETE CASCADE,
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (project_id, email)
);

ALTER TABLE public.project_allowed_emails ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins can manage allowed emails"
ON public.project_allowed_emails FOR ALL
TO authenticated
USING (true) WITH CHECK (true);


-- 4. Portfolio projects table
CREATE TABLE public.portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  category text,
  location text,
  date text,
  cover_image text,
  images jsonb DEFAULT '[]'::jsonb,
  tags jsonb DEFAULT '[]'::jsonb,
  featured boolean DEFAULT false,
  published boolean DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public can read published portfolio"
ON public.portfolio_projects FOR SELECT
TO anon, authenticated
USING (published = true);

CREATE POLICY "admins manage portfolio"
ON public.portfolio_projects FOR ALL
TO authenticated
USING (true) WITH CHECK (true);


-- 5. Blog posts table
CREATE TABLE public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text,
  content text,
  cover_image text,
  category text,
  tags jsonb DEFAULT '[]'::jsonb,
  published boolean DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public can read published blogs"
ON public.blog_posts FOR SELECT
TO anon, authenticated
USING (published = true);

CREATE POLICY "admins manage blog"
ON public.blog_posts FOR ALL
TO authenticated
USING (true) WITH CHECK (true);


-- 6. Auto-update updated_at on all tables
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.client_projects
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.portfolio_projects
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.blog_posts
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
