-- Add deny-all RLS policies on portal_auth_attempts
-- This table should only be accessed by edge functions using service role

-- Deny SELECT for all users (service role bypasses RLS)
CREATE POLICY "No direct access to auth attempts"
ON public.portal_auth_attempts
FOR SELECT
USING (false);

-- Deny INSERT for all users
CREATE POLICY "No direct insert to auth attempts"
ON public.portal_auth_attempts
FOR INSERT
WITH CHECK (false);

-- Deny UPDATE for all users
CREATE POLICY "No direct update to auth attempts"
ON public.portal_auth_attempts
FOR UPDATE
USING (false);

-- Deny DELETE for all users
CREATE POLICY "No direct delete to auth attempts"
ON public.portal_auth_attempts
FOR DELETE
USING (false);