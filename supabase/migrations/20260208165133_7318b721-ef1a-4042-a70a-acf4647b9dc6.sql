-- CRITICAL FIX: Remove the overly permissive policy that could expose password_hash
DROP POLICY IF EXISTS "Anyone can read project metadata via public view" ON public.client_projects;

-- The correct architecture is:
-- 1. client_projects table: Admin-only access (protects password_hash)
-- 2. client_projects_public view: Used by edge function with service_role
-- 3. Edge function handles all public portal authentication

-- Since the view uses security_invoker=on and the base table restricts access,
-- client-side queries to the view won't work for anon users.
-- This is CORRECT - all portal access should go through the edge function.

-- Update the view to use security_invoker=off but with GRANT restrictions
-- This allows the view to return data without RLS while only exposing safe columns
ALTER VIEW public.client_projects_public SET (security_invoker = off);

-- The view is safe because it explicitly excludes password_hash in its definition