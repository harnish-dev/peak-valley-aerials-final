-- Fix: Use security_invoker = on (secure approach)
-- This makes the view respect RLS of the underlying table
ALTER VIEW public.client_projects_public SET (security_invoker = on);

-- The underlying client_projects table has RLS that only allows admin SELECT.
-- But our edge function uses service_role which bypasses RLS.
-- For the client-side to query this view, we need to allow anon access.

-- Since views with security_invoker=on inherit RLS from base table,
-- and client_projects only allows admin SELECT, we need a different approach.

-- Drop and recreate the view as a SECURITY INVOKER view with explicit grants
-- This ensures proper security while maintaining public portal functionality