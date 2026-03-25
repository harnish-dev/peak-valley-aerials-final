-- Contact form submissions table
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  service text,
  location text,
  budget text,
  project_details text,
  form_source text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'quoted', 'closed')),
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a contact form (anon or authenticated)
CREATE POLICY "anyone can submit contact form"
  ON public.contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only admins can read submissions
CREATE POLICY "admins can read contact submissions"
  ON public.contact_submissions FOR SELECT
  TO authenticated
  USING (public.is_admin_by_whitelist());

-- Only admins can update submissions (change status, add notes)
CREATE POLICY "admins can update contact submissions"
  ON public.contact_submissions FOR UPDATE
  TO authenticated
  USING (public.is_admin_by_whitelist());

-- Only admins can delete submissions
CREATE POLICY "admins can delete contact submissions"
  ON public.contact_submissions FOR DELETE
  TO authenticated
  USING (public.is_admin_by_whitelist());
