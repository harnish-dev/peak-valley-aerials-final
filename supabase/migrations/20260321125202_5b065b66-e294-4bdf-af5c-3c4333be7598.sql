CREATE POLICY "admins can read notifications"
ON public.notifications
FOR SELECT
TO authenticated
USING (is_admin_by_whitelist());