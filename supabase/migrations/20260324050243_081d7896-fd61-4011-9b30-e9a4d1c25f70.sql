
-- Service Pages table
CREATE TABLE public.service_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  content text,
  hero_image text,
  icon text DEFAULT 'Camera',
  meta_title text,
  meta_description text,
  features jsonb DEFAULT '[]'::jsonb,
  published boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.service_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public can read published services" ON public.service_pages
  FOR SELECT TO anon, authenticated USING (published = true);

CREATE POLICY "admins manage services" ON public.service_pages
  FOR ALL TO authenticated USING (is_admin_by_whitelist()) WITH CHECK (is_admin_by_whitelist());

CREATE TRIGGER service_pages_updated_at BEFORE UPDATE ON public.service_pages
  FOR EACH ROW EXECUTE FUNCTION handle_updated_at();

-- Location Pages table
CREATE TABLE public.location_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  city text NOT NULL,
  region text DEFAULT '',
  slug text UNIQUE NOT NULL,
  description text,
  city_description text,
  hero_image text,
  highlights jsonb DEFAULT '[]'::jsonb,
  neighborhoods jsonb DEFAULT '[]'::jsonb,
  gallery_images jsonb DEFAULT '[]'::jsonb,
  meta_title text,
  meta_description text,
  published boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.location_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public can read published locations" ON public.location_pages
  FOR SELECT TO anon, authenticated USING (published = true);

CREATE POLICY "admins manage locations" ON public.location_pages
  FOR ALL TO authenticated USING (is_admin_by_whitelist()) WITH CHECK (is_admin_by_whitelist());

CREATE TRIGGER location_pages_updated_at BEFORE UPDATE ON public.location_pages
  FOR EACH ROW EXECUTE FUNCTION handle_updated_at();

-- Gallery Images table
CREATE TABLE public.gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url text NOT NULL,
  alt text DEFAULT '',
  category text DEFAULT 'General',
  caption text,
  sort_order integer DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public can read published gallery" ON public.gallery_images
  FOR SELECT TO anon, authenticated USING (published = true);

CREATE POLICY "admins manage gallery" ON public.gallery_images
  FOR ALL TO authenticated USING (is_admin_by_whitelist()) WITH CHECK (is_admin_by_whitelist());

CREATE TRIGGER gallery_images_updated_at BEFORE UPDATE ON public.gallery_images
  FOR EACH ROW EXECUTE FUNCTION handle_updated_at();
