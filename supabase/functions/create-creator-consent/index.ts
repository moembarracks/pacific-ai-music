import { authenticatedClient, corsHeaders, jsonResponse, readJson } from "../_shared/http.ts";

const allowedAssetTypes = ["likeness", "voice", "music", "script"];
const allowedRightsBases = ["self", "rights_holder", "authorised_representative"];
const allowedScopes = ["ai_avatar_video", "ai_voice_video", "ai_music_video"];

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
    const assetType = body.asset_type;
    const rightsBasis = body.rights_basis;
    const permissionScope = body.permission_scope;
    const consentVersion = body.consent_version;
    if (!allowedAssetTypes.includes(String(assetType)) ||
        !allowedRightsBases.includes(String(rightsBasis)) ||
        !allowedScopes.includes(String(permissionScope)) ||
        typeof consentVersion !== "string" || !/^[A-Za-z0-9._-]{1,32}$/.test(consentVersion)) {
      return jsonResponse({ ok: false, error: "Consent details are invalid." }, 400, headers);
    }

    const { client, user } = await authenticatedClient(req);
    const { data, error } = await client.from("pam_creator_consents").insert({
      creator_user_id: user.id,
      asset_type: assetType,
      rights_basis: rightsBasis,
      permission_scope: permissionScope,
      consent_version: consentVersion,
    }).select("id, asset_type, rights_basis, permission_scope, consent_version, granted_at, revoked_at").single();

    if (error) {
      return jsonResponse({ ok: false, error: "Consent could not be recorded. Check the deployed database migration and permissions." }, 400, headers);
    }
    return jsonResponse({ ok: true, consent: data }, 201, headers);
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
