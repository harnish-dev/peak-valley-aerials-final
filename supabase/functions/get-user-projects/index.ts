import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const HANDLER_TIMEOUT_MS = 10000;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const headers = { ...corsHeaders, "Content-Type": "application/json" };

  const handler = async (): Promise<Response> => {
    try {
      const authHeader = req.headers.get("Authorization");
      if (!authHeader?.startsWith("Bearer ")) {
        return new Response(JSON.stringify({ error: "auth_failed" }), { status: 401, headers });
      }

      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
      const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

      const userClient = createClient(supabaseUrl, supabaseAnonKey, {
        global: { headers: { Authorization: authHeader } },
      });

      const { data: { user }, error: userError } = await userClient.auth.getUser();
      if (userError || !user?.email) {
        return new Response(JSON.stringify({ error: "auth_failed" }), { status: 401, headers });
      }

      const normalizedEmail = user.email.toLowerCase().trim();
      const adminClient = createClient(supabaseUrl, serviceRoleKey);

      // Find all project IDs this email has access to
      const { data: accessRows, error: accessError } = await adminClient
        .from("project_allowed_emails")
        .select("project_id")
        .ilike("email", normalizedEmail);

      if (accessError) {
        console.error("get-user-projects: failed to fetch access rows:", accessError.message);
        return new Response(JSON.stringify({ error: "server_error" }), { status: 500, headers });
      }

      if (!accessRows || accessRows.length === 0) {
        return new Response(JSON.stringify({ projects: [] }), { headers });
      }

      const projectIds = accessRows.map((r: { project_id: string }) => r.project_id);

      // Fetch project summaries (no full config needed for listing)
      const { data: projects, error: projectError } = await adminClient
        .from("client_projects")
        .select("id, slug, name, client, project_type, description, location, date, config")
        .in("id", projectIds)
        .order("created_at", { ascending: false });

      if (projectError) {
        console.error("get-user-projects: failed to fetch projects:", projectError.message);
        return new Response(JSON.stringify({ error: "server_error" }), { status: 500, headers });
      }

      // Return projects with just the hero image from config for thumbnails
      const projectSummaries = (projects || []).map((p: any) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        client: p.client,
        projectType: p.project_type,
        description: p.description,
        location: p.location,
        date: p.date,
        heroImage: p.config?.heroImages?.[0] || null,
      }));

      return new Response(JSON.stringify({ projects: projectSummaries }), { headers });
    } catch (error) {
      console.error("get-user-projects error:", error);
      return new Response(JSON.stringify({ error: "server_error" }), { status: 500, headers });
    }
  };

  const result = await Promise.race([
    handler(),
    new Promise<Response>((resolve) =>
      setTimeout(() => {
        resolve(new Response(JSON.stringify({ error: "timeout" }), { status: 504, headers }));
      }, HANDLER_TIMEOUT_MS)
    ),
  ]);

  return result;
});
