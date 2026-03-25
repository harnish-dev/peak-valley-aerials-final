
-- Allow authenticated admins to upload files to project-images bucket
CREATE POLICY "admins can upload project images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'project-images'
  AND public.is_admin_by_whitelist()
);

-- Allow authenticated admins to update files in project-images bucket
CREATE POLICY "admins can update project images"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'project-images'
  AND public.is_admin_by_whitelist()
);

-- Allow authenticated admins to delete files from project-images bucket
CREATE POLICY "admins can delete project images"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'project-images'
  AND public.is_admin_by_whitelist()
);
