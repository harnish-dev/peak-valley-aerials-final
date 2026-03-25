ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS author_name text DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS author_bio text DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS author_avatar text DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS meta_title text DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS meta_description text DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS reading_time_minutes integer DEFAULT NULL;