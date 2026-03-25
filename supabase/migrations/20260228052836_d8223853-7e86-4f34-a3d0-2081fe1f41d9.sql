
-- The existing trigger only fires on INSERT (first time signup)
-- But Google OAuth users who already exist trigger an UPDATE, not INSERT
-- This means returning users never get their role auto-assigned

-- Fix: also run auto_assign on last_sign_in_at update
CREATE OR REPLACE FUNCTION public.auto_assign_admin_role()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.email IN ('harnish@apexranker.com', 'project@apexranker.com') THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

-- Keep the INSERT trigger (for first-ever signup)
DROP TRIGGER IF EXISTS auto_assign_admin_on_signup ON auth.users;
CREATE TRIGGER auto_assign_admin_on_signup
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.auto_assign_admin_role();

-- Add UPDATE trigger (for every subsequent login)
DROP TRIGGER IF EXISTS auto_assign_admin_on_login ON auth.users;
CREATE TRIGGER auto_assign_admin_on_login
AFTER UPDATE OF last_sign_in_at ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.auto_assign_admin_role();
