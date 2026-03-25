
CREATE TABLE public.page_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_slug text UNIQUE NOT NULL,
  hero_heading text,
  hero_subheading text,
  meta_title text,
  meta_description text,
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.page_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anyone can read page content"
ON public.page_content FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "admins can manage page content"
ON public.page_content FOR ALL TO authenticated
USING (is_admin_by_whitelist())
WITH CHECK (is_admin_by_whitelist());

CREATE TRIGGER handle_page_content_updated_at
  BEFORE UPDATE ON public.page_content
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

INSERT INTO public.page_content (page_slug, hero_heading, hero_subheading, meta_title, meta_description) VALUES
('home', 'Professional Drone & Aerial Photography in Houston, Texas', 'Construction documentation, real estate, photogrammetry, LiDAR scanning. FAA Part 107 certified.', 'Peak Valley Aerials - Professional Drone & Aerial Photography in Houston, Texas', 'Premier drone and aerial photography services in Houston, Texas. Construction documentation, real estate, photogrammetry, LiDAR scanning. FAA Part 107 certified.'),
('about', 'Houston''s Premier Drone & Aerial Data Company', 'Empowering construction, engineering, and real estate teams with precision aerial data since 2018.', 'About Peak Valley Aerials - Our Story & Team', 'Learn about Peak Valley Aerials, Houston''s trusted drone photography company. FAA Part 107 certified pilots specializing in construction, real estate & mapping.'),
('services', 'Professional Drone & Aerial Services', 'From stunning aerial photography to precision mapping and 3D modeling, we deliver comprehensive drone services backed by cutting-edge equipment and years of experience.', 'Drone Photography & Mapping Services in Houston, TX', 'Aerial photography, photogrammetry, 3D mapping, GIS services, LiDAR scanning, and AR overlays. Professional drone services for construction, real estate & more.'),
('contact', 'Let''s Talk About Your Project', 'Ready to capture your project from above? Our team is here to provide expert consultation and a detailed quote tailored to your needs.', 'Contact Us - Get a Free Drone Photography Quote', 'Contact Peak Valley Aerials for a free quote on drone photography, photogrammetry, LiDAR scanning and more in Houston, TX. Call (281) 961-6324 or fill out our form.'),
('gallery', 'Our Gallery', 'A visual showcase of our aerial and ground photography work across Texas.', 'Drone Photography Gallery - Peak Valley Aerials Portfolio', 'Browse our gallery of aerial photography, drone videography, photogrammetry maps, and 3D models from projects across Houston and Texas.');
