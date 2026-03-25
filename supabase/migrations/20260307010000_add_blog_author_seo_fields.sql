-- Add author and SEO fields to blog_posts
ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS author_name text DEFAULT 'Peak Valley Aerials',
  ADD COLUMN IF NOT EXISTS author_bio text,
  ADD COLUMN IF NOT EXISTS author_avatar text,
  ADD COLUMN IF NOT EXISTS meta_description text,
  ADD COLUMN IF NOT EXISTS featured boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS reading_time_minutes integer;
