
-- Drop the existing FOR ALL policy
DROP POLICY IF EXISTS "Admins can manage allowed emails" ON public.project_allowed_emails;

-- Create explicit per-operation policies (all admin-only)
CREATE POLICY "Admins can select allowed emails"
ON public.project_allowed_emails
FOR SELECT
TO authenticated
USING (public.is_admin());

CREATE POLICY "Admins can insert allowed emails"
ON public.project_allowed_emails
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update allowed emails"
ON public.project_allowed_emails
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete allowed emails"
ON public.project_allowed_emails
FOR DELETE
TO authenticated
USING (public.is_admin());
