-- 1. Drop dangerous triggers from reserved auth.users schema
DROP TRIGGER IF EXISTS on_auth_user_created_assign_admin ON auth.users;
DROP TRIGGER IF EXISTS auto_assign_admin_on_signup ON auth.users;
DROP TRIGGER IF EXISTS auto_assign_admin_on_login ON auth.users;

-- 2. Tighten RLS policies: require authentication instead of USING (true)

-- blog_posts
DROP POLICY IF EXISTS "admins manage blog" ON blog_posts;
CREATE POLICY "authenticated users manage blog"
  ON blog_posts FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- portfolio_projects
DROP POLICY IF EXISTS "admins manage portfolio" ON portfolio_projects;
CREATE POLICY "authenticated users manage portfolio"
  ON portfolio_projects FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- client_projects
DROP POLICY IF EXISTS "admins can do everything with projects" ON client_projects;
CREATE POLICY "authenticated users manage client projects"
  ON client_projects FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- project_allowed_emails
DROP POLICY IF EXISTS "admins can manage allowed emails" ON project_allowed_emails;
CREATE POLICY "authenticated users manage allowed emails"
  ON project_allowed_emails FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');