-- Hard Reset: Drop ALL database objects

-- 1. Drop triggers first (dependency on functions)
DROP TRIGGER IF EXISTS validate_content_value ON public.site_content;
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- 2. Drop all RLS policies (dependency on tables)
DROP POLICY IF EXISTS "Admins can delete projects" ON public.client_projects;
DROP POLICY IF EXISTS "Admins can insert projects" ON public.client_projects;
DROP POLICY IF EXISTS "Admins can update projects" ON public.client_projects;
DROP POLICY IF EXISTS "Only admins can access full project data" ON public.client_projects;

DROP POLICY IF EXISTS "No direct access to auth attempts" ON public.portal_auth_attempts;
DROP POLICY IF EXISTS "No direct delete to auth attempts" ON public.portal_auth_attempts;
DROP POLICY IF EXISTS "No direct insert to auth attempts" ON public.portal_auth_attempts;
DROP POLICY IF EXISTS "No direct update to auth attempts" ON public.portal_auth_attempts;

DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;

DROP POLICY IF EXISTS "Admins and editors can insert content" ON public.site_content;
DROP POLICY IF EXISTS "Admins and editors can update content" ON public.site_content;
DROP POLICY IF EXISTS "Admins can delete content" ON public.site_content;
DROP POLICY IF EXISTS "Anyone can read site content" ON public.site_content;

DROP POLICY IF EXISTS "Admins can delete roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can insert roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;

-- 3. Drop tables
DROP TABLE IF EXISTS public.portal_auth_attempts CASCADE;
DROP TABLE IF EXISTS public.client_projects CASCADE;
DROP TABLE IF EXISTS public.site_content CASCADE;
DROP TABLE IF EXISTS public.user_roles CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- 4. Drop functions
DROP FUNCTION IF EXISTS public.get_project_metadata(text);
DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role);
DROP FUNCTION IF EXISTS public.is_admin_or_editor(uuid);
DROP FUNCTION IF EXISTS public.validate_content_value_length();
DROP FUNCTION IF EXISTS public.cleanup_old_auth_attempts();
DROP FUNCTION IF EXISTS public.update_updated_at_column();
DROP FUNCTION IF EXISTS public.handle_new_user();

-- 5. Drop custom types
DROP TYPE IF EXISTS public.app_role CASCADE;