import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const workspace = read("../pam-integrated-platform.js");
const shared = read("../supabase/functions/_shared/http.ts");
const consent = read("../supabase/functions/create-creator-consent/index.ts");
const request = read("../supabase/functions/submit-production-request/index.ts");
const config = read("../supabase/config.toml");

const checks = [
  ["prototype warning is visible", /Prototype status/.test(workspace)],
  ["creator ownership declarations are not treated as verified", /Unverified — review required/.test(workspace)],
  ["royalty creator share remains 85%", /gross\*\.85/.test(workspace)],
  ["PAM commission remains 15%", /gross\*\.15/.test(workspace)],
  ["K50 threshold is clearly labelled", /K50 threshold/.test(workspace)],
  ["backup import is size-limited", /file\.size>2\*1024\*1024/.test(workspace)],
  ["backup import checks format and version", /format!==\"PAM-integrated-suite\"\|\|d\.version!==1/.test(workspace)],
  ["user-entered values are HTML-escaped", /const esc=s=>String\(s\?\?\""\)\.replace/.test(workspace)],
  ["no browser-side provider API keys are embedded", !/(HEYGEN_API_KEY|DID_API_KEY|SUPABASE_SERVICE_ROLE_KEY)/.test(workspace)],
  ["Edge Functions verify bearer tokens with Supabase Auth", /auth\.getUser\(token\)/.test(shared)],
  ["Edge Function request bodies are size-limited", /16_384/.test(shared)],
  ["CORS uses an explicit origin allowlist", /PAM_ALLOWED_ORIGINS/.test(shared)],
  ["consent creator ID comes from the verified user", /creator_user_id:\s*user\.id/.test(consent)],
  ["production request creator ID comes from the verified user", /creator_user_id:\s*user\.id/.test(request)],
  ["production requests are forced into submitted status", /request_status:\s*\"submitted\"/.test(request)],
  ["Edge Function JWT verification is enabled", /verify_jwt\s*=\s*true/.test(config)]
];

for (const [name, passed] of checks) {
  assert.ok(passed, `PAM security check failed: ${name}`);
  process.stdout.write(`PASS ${name}\n`);
}
process.stdout.write(`\n${checks.length} PAM workspace and backend guardrail checks passed.\n`);
