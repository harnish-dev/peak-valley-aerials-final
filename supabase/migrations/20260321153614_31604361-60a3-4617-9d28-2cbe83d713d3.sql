CREATE POLICY "admins can update notifications"
ON public.notifications FOR UPDATE TO authenticated
USING (is_admin_by_whitelist())
WITH CHECK (is_admin_by_whitelist());

CREATE POLICY "admins can delete notifications"
ON public.notifications FOR DELETE TO authenticated
USING (is_admin_by_whitelist());