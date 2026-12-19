import { authenticatedClient, corsHeaders, isUuid, jsonResponse, readJson } from "../_shared/http.ts";

const allowedProviders = ["heygen", "d-id"];
const allowedTypes = ["avatar_video", "voice_video", "music_video"];

Deno.serve(async (req: Request) => {
  let headers: HeadersInit;
  try {
    headers = corsHeaders(req.headers.get("Origin"));
  } catch {
    return jsonResponse({ ok: false, error: "Origin not permitted." }, 403, {});
  }
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return jsonResponse({ ok: false, error: "Method not allowed." }, 405, headers);
  if (!req.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) {
    return jsonResponse({ ok: false, error: "JSON content type required." }, 415, headers);
  }

  try {
    const body = await readJson(req);
    if (!isUuid(body.consent_id) ||
        !allowedProviders.includes(String(body.provider_candidate)) ||
        !allowedTypes.includes(String(body.production_type)) ||
        (body.creator_notes !== undefined &&
          (typeof body.creator_notes !== "string" || body.creator_notes.length > 1000))) {
      return jsonResponse({ ok: false, error: "Production request details are invalid." }, 400, headers);
    }

    const { client, user } = await authenticatedClient(req);
    const { data, error } = await client.from("pam_ai_production_requests").insert({
      creator_user_id: user.id,
      consent_id: body.consent_id,
      provider_candidate: body.provider_candidate,
      production_type: body.production_type,
      request_status: "submitted",
      creator_notes: typeof body.creator_notes === "string" ? body.creator_notes.trim() : null,
    }).select("id, consent_id, provider_candidate, production_type, request_status, created_at").single();

    if (error) {
      return jsonResponse({ ok: false, error: "Request was not accepted. A matching, active consent may be missing." }, 400, headers);
    }
    return jsonResponse({
      ok: true,
      request: data,
      notice: "Submitted for review only. No provider is called and no credits or money are spent.",
    }, 201, headers);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    const status = message === "AUTH_REQUIRED" || message === "AUTH_INVALID" ? 401 :
      message === "BODY_TOO_LARGE" ? 413 :
      message === "SERVER_CONFIGURATION_MISSING" ? 503 : 400;
    const safeMessage = status === 401 ? "A valid signed-in session is required." :
      status === 413 ? "Request body is too large." :
      status === 503 ? "Backend is not configured." : "Request could not be processed.";
    return jsonResponse({ ok: false, error: safeMessage }, status, headers);
  }
});
