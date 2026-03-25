-- Phase 1: Simplify Client Portal Database Schema

-- 1. Drop portal_access_tokens table (no longer needed with localStorage sessions)
DROP TABLE IF EXISTS public.portal_access_tokens;

-- 2. Drop token cleanup function (tokens no longer stored in database)
DROP FUNCTION IF EXISTS public.cleanup_expired_portal_tokens();

-- 3. Add content column to client_projects for storing dynamic project data (Drive links, etc.)
ALTER TABLE public.client_projects 
ADD COLUMN IF NOT EXISTS content JSONB DEFAULT '{}'::jsonb;

-- 4. Add a comment describing the content structure
COMMENT ON COLUMN public.client_projects.content IS 'Stores dynamic project content as JSON: hero, summary, videos, downloads (with Google Drive URLs), gallery, virtualTourUrl, notes, contact';