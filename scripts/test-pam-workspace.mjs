import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const source = readFileSync(new URL("../pam-integrated-platform.js", import.meta.url), "utf8");

const checks = [
  ["prototype warning is visible", /Prototype status/.test(source)],
  ["creator ownership declarations are not treated as verified", /Unverified — review required/.test(source)],
  ["royalty creator share remains 85%", /gross\*\.85/.test(source)],
  ["PAM commission remains 15%", /gross\*\.15/.test(source)],
  ["K50 threshold is clearly labelled", /K50 threshold/.test(source)],
  ["backup import is size-limited", /file\.size>2\*1024\*1024/.test(source)],
  ["backup import checks format and version", /format!==\"PAM-integrated-suite\"\|\|d\.version!==1/.test(source)],
  ["user-entered values are HTML-escaped", /const esc=s=>String\(s\?\?\""\)\.replace/.test(source)],
  ["no browser-side provider API keys are embedded", !/(HEYGEN_API_KEY|DID_API_KEY|SUPABASE_SERVICE_ROLE_KEY)/.test(source)]
];

for (const [name, passed] of checks) {
  assert.ok(passed, `PAM workspace check failed: ${name}`);
  process.stdout.write(`PASS ${name}\n`);
}

process.stdout.write(`\n${checks.length} PAM workspace guardrail checks passed.\n`);
