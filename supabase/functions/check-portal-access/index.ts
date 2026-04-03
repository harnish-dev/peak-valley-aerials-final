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
      // 1. Validate JWT
      const authHeader = req.headers.get("Authorization");
      if (!authHeader?.startsWith("Bearer ")) {
        console.warn("Portal access: missing or invalid Authorization header");
        return new Response(JSON.stringify({ error: "auth_failed" }), { status: 401, headers });
      }

      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
      const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

      const userClient = createClient(supabaseUrl, supabaseAnonKey, {
        global: { headers: { Authorization: authHeader } },
      });

      const { data: { user }, error: userError } = await userClient.auth.getUser();
      if (userError || !user) {
        console.error("Portal access: getUser failed:", userError?.message);
        return new Response(JSON.stringify({ error: "auth_failed" }), { status: 401, headers });
      }

      const userEmail = user.email;
      if (!userEmail) {
        console.warn("Portal access: user has no email, uid:", user.id);
        return new Response(JSON.stringify({ error: "auth_failed" }), { status: 401, headers });
      }

      // 2. Parse slug from request body
      const body = await req.json().catch(() => ({}));
      const slug = body.slug;
      if (!slug || typeof slug !== "string") {
        console.warn("Portal access: missing or invalid slug");
        return new Response(JSON.stringify({ error: "not_found" }), { status: 400, headers });
      }

      // 3. Use service role to check access (bypasses RLS)
      const adminClient = createClient(supabaseUrl, serviceRoleKey);

      const { data: project, error: projectError } = await adminClient
        .from("client_projects")
        .select("id, slug, name, client, config, date, location, project_type, description")
        .eq("slug", slug)
        .single();

      if (projectError || !project) {
        console.warn("Portal access: project not found for slug:", slug, projectError?.message);
        return new Response(JSON.stringify({ error: "access_denied" }), { status: 403, headers });
      }

      // 4. Check if user email is in the allowed list (trim + lowercase both sides)
      const normalizedEmail = userEmail.toLowerCase().trim();

      const { data: allowedEmails, error: accessError } = await adminClient
        .from("project_allowed_emails")
        .select("email")
        .eq("project_id", project.id);

      if (accessError) {
        console.error("Portal access: failed to fetch allowed emails:", accessError.message);
        return new Response(JSON.stringify({ error: "not_authorized" }), { status: 403, headers });
      }

      const isAllowed = (allowedEmails || []).some(
        (row: { email: string }) => row.email.toLowerCase().trim() === normalizedEmail
      );

      if (!isAllowed) {
        console.warn("Portal access: email not authorized:", normalizedEmail, "for project:", slug);
        return new Response(JSON.stringify({ error: "access_denied" }), { status: 403, headers });
      }

      // 5. Authorized — return project data
      return new Response(JSON.stringify({ project }), { headers });
    } catch (error) {
      console.error("Portal access check error:", error);
      return new Response(JSON.stringify({ error: "auth_failed" }), { status: 500, headers });
    }
  };

  // Wrap handler with 6-second timeout
  const result = await Promise.race([
    handler(),
    new Promise<Response>((resolve) =>
      setTimeout(() => {
        console.error("Portal access: handler timed out after 6s");
        resolve(new Response(JSON.stringify({ error: "auth_failed", message: "Request timed out" }), { status: 504, headers }));
      }, HANDLER_TIMEOUT_MS)
    ),
  ]);

  return result;
});
