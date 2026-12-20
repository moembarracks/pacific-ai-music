import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://moembarracks.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin"
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), {
    status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" }
  });

  const authHeader = req.headers.get("Authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) return new Response(JSON.stringify({ error: "Sign-in required." }), {
    status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" }
  });

  const url = Deno.env.get("SUPABASE_URL")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const authClient = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: authData, error: authError } = await authClient.auth.getUser(token);
  const user = authData?.user;

  if (authError || !user || user.email?.toLowerCase() !== "terazump@gmail.com" ||
      user.app_metadata?.pam_role !== "founder") {
    return new Response(JSON.stringify({ error: "Founder access required." }), {
      status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }

  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const tables = [
    ["members", "pam_profiles"],
    ["plans", "pam_plans"],
    ["subscriptions", "pam_subscriptions"],
    ["marketplaceSales", "pam_marketplace_sales"],
    ["payoutRequests", "pam_creator_payouts"],
    ["creatorApplications", "pam_creator_applications"]
  ] as const;

  const counts: Record<string, number> = {};
  for (const [key, table] of tables) {
    const { count, error } = await admin.from(table).select("*", { count: "exact", head: true });
    if (error) {
      return new Response(JSON.stringify({ error: "Dashboard data is temporarily unavailable." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }
    counts[key] = count ?? 0;
  }

  const { count: awaitingReview, error: reviewCountError } = await admin
    .from("pam_creator_applications")
    .select("*", { count: "exact", head: true })
    .in("status", ["submitted", "under_review", "needs_information"]);
  if (reviewCountError) {
    return new Response(JSON.stringify({ error: "Creator review totals are temporarily unavailable." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
  counts.applicationsAwaitingReview = awaitingReview ?? 0;

  const { error: auditError } = await admin.from("pam_founder_audit_log").insert({
    actor_user_id: user.id,
    actor_email: user.email,
    event_type: "founder_dashboard_viewed",
    outcome: "success",
    details: { source: "founder_dashboard" }
  });
  if (auditError) {
    return new Response(JSON.stringify({ error: "Security activity could not be recorded. Dashboard access is paused." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }

  const { data: activity, error: activityError } = await admin
    .from("pam_founder_audit_log")
    .select("event_type,outcome,created_at")
    .order("created_at", { ascending: false })
    .limit(15);
  if (activityError) {
    return new Response(JSON.stringify({ error: "Security activity is temporarily unavailable." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }

  return new Response(JSON.stringify({
    ok: true,
    founder: { email: user.email, displayName: "Simon Anton" },
    counts,
    activity,
    generatedAt: new Date().toISOString(),
    accessMode: "read_only"
  }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" } });
});