
-- Create notifications table
CREATE TABLE public.notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.client_projects(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('approval', 'revision', 'project_created')),
  message TEXT NOT NULL,
  client_email TEXT,
  read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Authenticated users can insert notifications (clients submitting approval/revision)
CREATE POLICY "authenticated users can insert notifications"
ON public.notifications
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Admins can read all notifications
CREATE POLICY "admins can read all notifications"
ON public.notifications
FOR SELECT
TO authenticated
USING (public.is_admin());

-- Admins can update notifications (mark as read)
CREATE POLICY "admins can update notifications"
ON public.notifications
FOR UPDATE
TO authenticated
USING (public.is_admin());

-- Admins can delete notifications
CREATE POLICY "admins can delete notifications"
ON public.notifications
FOR DELETE
TO authenticated
USING (public.is_admin());

-- Create project-images storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('project-images', 'project-images', true);

-- Storage policies: admins can upload
CREATE POLICY "admins can upload project images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'project-images' AND public.is_admin());

-- Public can read project images
CREATE POLICY "anyone can view project images"
ON storage.objects
FOR SELECT
USING (bucket_id = 'project-images');

-- Admins can delete project images
CREATE POLICY "admins can delete project images"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'project-images' AND public.is_admin());
