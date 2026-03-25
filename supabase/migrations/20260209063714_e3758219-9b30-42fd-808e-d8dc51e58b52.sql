-- Step 1: Create SECURITY DEFINER function to safely expose project metadata
CREATE OR REPLACE FUNCTION public.get_project_metadata(p_slug TEXT)
RETURNS TABLE (
  id UUID,
  slug TEXT,
  title TEXT,
  requires_password BOOLEAN,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    cp.id,
    cp.slug,
    cp.title,
    (cp.password_hash IS NOT NULL) AS requires_password,
    cp.created_at,
    cp.updated_at
  FROM public.client_projects cp
  WHERE cp.slug = p_slug;
END;
$$;

-- Allow public access to this function
GRANT EXECUTE ON FUNCTION public.get_project_metadata(TEXT) TO anon, authenticated;

-- Add a comment explaining the security design
COMMENT ON FUNCTION public.get_project_metadata IS 
'SECURITY DEFINER function to safely expose project metadata without password_hash. 
This is intentionally designed to bypass RLS while only returning safe columns.';

-- Step 2: Drop the problematic view that triggers security scanner warnings
DROP VIEW IF EXISTS public.client_projects_public;