# Pacific AI Music — Systematic Stabilisation Plan

Status: Engineering baseline and staged work plan
Branch: pam/systematic-stabilisation
Base: main
Live production files are not changed by this plan.

## Operating rules
- Preserve the existing main branch and working features.
- Work on this isolated branch first; do not merge or publish untested changes.
- Never place credentials, private founder records, financial records, personal data, or secrets in public files, commits, logs, or documentation.
- Do not weaken authentication, authorisation, Row Level Security, copyright controls, payment checks, or creator ownership protections.
- Do not claim a feature is operational unless its real integration and end-to-end behaviour have been tested.
- Make small, reviewable changes and retain a rollback path.

## Baseline inspection — 22 December 2026
- The repository contains a large single-page `index.html` (approximately 672 KB / 9,722 lines) and `app.js` (approximately 97 KB / 1,142 lines).
- The homepage includes a large amount of inline CSS and embedded page/module markup. This increases regression risk and makes focused testing important.
- The homepage references several external scripts and stylesheets; their presence, load order, and runtime behaviour must be verified before refactoring.
- Navigation includes a Pacific charts link targeting `#pam28`. The chart section is marked `hidden` in the HTML. The original handler only opened it on a chart-link click and did not close it when visitors navigated elsewhere or when browser history restored the page. The handler has now been hardened on this branch: it closes the chart on initial load/pageshow and on other in-page navigation, and opens it only for a trusted visitor click on the dedicated chart link. This is a targeted containment fix, not yet a confirmed reproduction/fix on the live deployment.
- Some community, charts, and Creative Lab content explicitly describes itself as preview/demo functionality and stores some data locally in the browser. These must not be presented as live multi-user services.
- The repository currently has no `package.json` or `vercel.json` at its root (404 when checked); do not assume a build/test pipeline exists.

## Branch changes and static checks — 22 December 2026
- Updated `app.js` on this branch to make Pacific Music Charts visibility explicit and fail-closed on startup and navigation away. Commit: `fe82805edea020f995923d1b1a213b793102a4dd`.
- Static HTML scan of the branch `index.html`: 723 ID attributes, no duplicate IDs, 93 internal hash links, and no missing internal targets.
- The branch `index.html` contains 53 script tags. This is a static inventory only; browser execution, third-party script availability, console errors, and mobile behaviour have not yet been tested.
- The branch `app.js` now contains 1,181 lines. A repository-tree check found 58 tracked entries; all 16 relative asset references detected in `index.html` resolve to tracked paths. A basic pattern scan found no obvious private-key or service-role-secret markers in `index.html` or `app.js`; this is not a full secrets audit and does not prove that no sensitive information exists.
- No production branch or deployment was changed.

## Work sequence

### Stage 1 — Stabilise and map
1. Inventory repository files, entry points, script/style dependencies, and deployment configuration.
2. Identify homepage sections that should be visible on initial load versus opened only by deliberate navigation.
3. Reproduce and fix the Pacific Music Charts visibility issue without breaking the chart link.
4. Check for duplicate IDs, missing internal anchors, missing local assets, and JavaScript parse/runtime errors.
5. Verify responsive navigation and keyboard/accessibility basics.

### Stage 2 — Security and data boundaries
1. Review client-side code for exposed secrets and unsafe handling of user-provided content.
2. Review Supabase integration points and document required server-side checks and RLS assumptions.
3. Verify that founder/admin routes and sensitive data are not exposed by hiding UI alone.
4. Keep payment, payout, licensing, and creator-rights operations fail-closed until server-side verification is confirmed.

### Stage 3 — Product integrity
1. Map creator registration, authentication, profiles, submissions, dashboard, licensing, and payout flows.
2. Label preview-only features accurately and remove misleading success states.
3. Preserve the agreed creator economics and creator/rights-owner approval requirements.
4. Verify each external AI/media integration before describing it as connected or available.

### Stage 4 — Quality assurance and release
1. Run automated static checks where tooling permits.
2. Test key flows on mobile and desktop, including signed-out and authorised states.
3. Record known limitations and regression checks.
4. Prepare a reviewable pull request; do not merge or deploy until checks pass.

## Current release gate
No production release is approved by this plan. Changes must be tested on this branch and reviewed before merging to `main` or deploying to the public PAM site.

## Follow-up static QA — 25 December 2026
- Re-fetched the staged index.html and app.js from pam/systematic-stabilisation; JavaScript syntax parsing passed.
- Re-scanned the staged homepage: 723 ID attributes, zero duplicate IDs, 51 distinct internal hash targets, zero missing internal targets, and 53 script tags.
- A limited source-pattern scan found no private-key PEM marker or common Supabase service-role-key marker in these two files. This is not a complete secret scan and does not establish that the repository, deployment settings, history, or connected services contain no secrets.
- The source contains dynamic innerHTML rendering and inline event-handler attributes. Some dynamic values appear to pass through escaping helpers, but every data path must be reviewed for untrusted input before release; static pattern counts alone do not establish XSS safety.
- A print workflow uses window.open and document.write to prepare a local print view. Verify that all inserted user-authored text is safely escaped and that popup-blocked behaviour is clear on mobile.
- No browser automation, mobile device test, live deployment verification, Supabase permission test, or end-to-end creator/payment test has been performed in this pass.
- PR #9 was closed as a duplicate/superseded implementation. Continue chart stabilisation review through this branch and PR #6 to avoid competing implementations.


## Follow-up security and data-flow review — 25 December 2026

Scope: static review of the staged `app.js`, `index.html`, the three SQL migrations present in this branch, and `supabase/functions/pam-founder-dashboard/index.ts`. This is source inspection only; it is not a live penetration test, database-policy test, browser test, or deployment verification.

### Findings that look sound in the reviewed scope

- The browser bundle uses the Supabase publishable key. No service-role key was found in the reviewed frontend source. The founder dashboard Edge Function reads the service-role key from server-side environment variables and checks the authenticated user's trusted `app_metadata.pam_role` before using it.
- The membership migration enables RLS on profiles, plans, subscriptions, marketplace sales and creator payouts. Member/creator read policies scope records to `auth.uid()`; the browser is not granted direct write policies for subscription, sale or payout records.
- The consent/request migration enables RLS, scopes reads and inserts to the authenticated creator, requires an unrevoked matching consent for a production request, and deliberately provides no browser update/delete policy for review and completion fields.
- The dynamic HTML insertion points sampled in `app.js` and the finance centre escape stored/user-controlled text before interpolation. The creative-brief print view also escapes the brief before writing it into the print document. Other inspected outputs use `textContent` or DOM node creation.

### Items requiring resolution before production approval

1. **Founder dashboard CORS origin mismatch risk:** `pam-founder-dashboard/index.ts` currently allows only `https://moembarracks.github.io`. The project also has a Vercel production URL. If the dashboard is served from Vercel, browser requests from that origin will fail the CORS check. Confirm the actual intended production origin and add only explicitly approved origins; do not use a wildcard for this privileged endpoint.
2. **Founder identity is checked by both role and a fixed email:** the Edge Function and finance UI require `terazump@gmail.com` as well as `app_metadata.pam_role === 'founder'`. Keep the trusted role check as the authorization control, and confirm that the fixed email is the correct intended founder identity before release. A client-side email/role display check is not a substitute for server-side authorization and database RLS.
3. **Consent is a recorded declaration, not proof of rights:** the current consent table permits a signed-in creator to record a consent grant for their own account. This records a declaration but does not independently verify third-party authority, evidence, or ownership. Any actual AI production, publication or rights approval must remain blocked until the evidence/review workflow exists and is enforced server-side.
4. **Runtime and backend verification remain outstanding:** verify the deployed Edge Function's JWT setting and environment secrets; test RLS with two ordinary users and a founder; test unauthorized direct REST/RPC access; verify the finance Edge Function's own authorization and audit behavior; and exercise the dashboard from each approved production origin.

### Release status

No production code was changed by this review. No merge or deployment is authorized by these static findings. Keep PR #6 in draft until the CORS/host decision, backend authorization tests, mobile/desktop browser tests, and founder approval are complete.


## Live Supabase security inspection — 25 December 2026

Read-only inspection was performed against the active Supabase project `Pacific AI Music` (`sycgvjajtpbolhtvuinl`). No database, Auth, Edge Function, secret, or deployment settings were changed.

### Platform status and function configuration

- Project status: `ACTIVE_HEALTHY`; PostgreSQL 17.12.
- Six deployed Edge Functions were listed; all six were `ACTIVE` and configured with `verify_jwt=true`.
- The reviewed privileged founder/finance functions independently call Auth `getUser(token)` and check the trusted `app_metadata.pam_role === 'founder'`; sensitive finance RPC functions also verify the founder email and role from `auth.users.raw_app_meta_data`.
- The finance RPC functions are `SECURITY DEFINER`, but the live privilege check returned no EXECUTE privilege for `anon` or `authenticated`. Their fixed search path is `pg_catalog, private`, and the function bodies validate the founder identity before reading or posting finance data. Keep these grants and checks under regression control.
- The new-user profile trigger is a `SECURITY DEFINER` function in the non-exposed `private` schema with an empty search path and a schema-qualified insert into `public.pam_profiles`.

### RLS advisory findings: verified fail-closed for direct client roles

Supabase's security issue scan reported 22 tables with RLS enabled but no policies. A direct catalogue/privilege inspection confirmed that the 12 affected `private` tables have no schema USAGE or table privileges for `anon` or `authenticated`; the 10 affected `public` tables have no SELECT, INSERT, UPDATE or DELETE privileges for either client role. These tables are therefore not directly accessible to ordinary browser roles in the current grants snapshot. The warning is informational for this current configuration, not evidence that these rows are publicly readable. Do not add permissive policies just to silence the warning. Recheck grants and API exposure whenever migrations change.

### Outstanding security items

1. **Leaked-password protection is disabled** in Supabase Auth. This is an active warning. Enable Supabase Auth's leaked-password protection in the Auth password/security settings after reviewing the current product guidance; do not weaken password rules to work around it. No setting was changed during this inspection.
2. **Origin allow-list needs a founder decision.** The six deployed functions currently emit CORS headers for `https://moembarracks.github.io`. The finance overview and journal functions explicitly reject a different supplied Origin; other functions rely on browser CORS enforcement while retaining JWT/user authorization. If Vercel is the intended live host, browser preflight/calls from that host may fail. Confirm the canonical public host (GitHub Pages, Vercel, or both) before changing the allow-list. CORS is not an authorization control and must not replace JWT or role checks.
3. **Founder-members pagination:** the function currently loads at most the first 1,000 Auth users when mapping profile records. If the PAM membership grows beyond that, email-to-profile matching may be incomplete. Implement paginated Auth user retrieval before scale-up; do not increase the single-page fetch without checking the current API contract.
4. **Runtime authorization tests remain outstanding:** test with a normal user, an unconfirmed user, an expired session, and the founder; test direct REST/RPC attempts against no-policy tables; and verify function behavior from every approved origin. Static privilege inspection is not a penetration test.

### Release status

This was read-only inspection. No production setting or function was changed. PR remains draft. Do not merge or deploy until the canonical host is confirmed, leaked-password protection is addressed, authorization tests pass, and the founder approves the release.


## Approved public-origin update — 25 December 2026

Founder decision: use the Vercel deployment URL as PAM's official public website, while retaining the GitHub Pages URL as a secondary testing environment. The approved browser origins are therefore:

- `https://pacific-ai-music.vercel.app` — official public website.
- `https://moembarracks.github.io` — secondary testing environment.

The six active Supabase Edge Functions were updated and redeployed with an explicit two-origin allow-list:
- `pam-founder-activation` — version 3.
- `pam-founder-dashboard` — version 4.
- `pam-founder-members` — version 3.
- `pam-finance-journal` — version 2.
- `pam-finance-overview` — version 2.
- `pam-content-rights` — version 11.

Each function now rejects a supplied Origin outside the allow-list and only returns `Access-Control-Allow-Origin` for one of the two approved origins. No wildcard origin was introduced. All six were re-fetched after deployment and confirmed `ACTIVE` with `verify_jwt=true`; source checks confirmed both approved origins and the unapproved-origin guard are present.

This deployment changes browser-origin handling only. It does not grant founder privileges, change database grants/RLS, alter finance logic, or replace JWT and trusted app-metadata role checks. No database schema, Auth setting, secret, or production website code was changed.

### Verification still required

- Execute real browser preflight and authenticated requests from both approved origins.
- Confirm an unapproved browser origin is rejected.
- Test normal-user, unconfirmed-user, expired-session, and founder access paths.
- Verify dashboard, finance, and creator-rights flows end to end.
- Enable and verify Supabase Auth leaked-password protection.
- Address the founder-members Auth pagination limit before membership exceeds the current first-page fetch.

The source/deployment verification above is not a substitute for those runtime tests. Keep PR #6 in draft and do not merge the website branch until the remaining release gates pass and the founder approves.


## Founder-members pagination correction — 25 December 2026

The deployed `pam-founder-members` Edge Function was updated from version 3 to version 4.

- Email searches now walk Auth Admin `listUsers({ page, perPage: 1000 })` pages until a short final page is returned, instead of searching only the first 1,000 accounts.
- For the current 25-profile page, account details are retrieved by profile user ID with Auth Admin `getUserById`. This avoids loading the entire Auth directory into memory for ordinary member-list and display-name searches.
- If any required Auth account lookup fails, the endpoint returns an error rather than presenting incomplete account status as if it were reliable.
- Existing founder email plus trusted `app_metadata.pam_role === 'founder'` checks, JWT verification, two-origin CORS allow-list, read-only response, and fail-closed audit logging remain in place.
- The deployed function was re-fetched and source-checked: version 4, `ACTIVE`, `verify_jwt=true`; pagination loop, short-page termination, per-profile account lookup, founder role check, audit fail-closed path, and both approved origins were confirmed.
- Supabase JavaScript Auth Admin documentation confirms `listUsers` accepts numeric `page` and `perPage` parameters. This implementation follows that documented interface.

### Verification still required

This was deployment/source verification only. No runtime test with more than 1,000 Auth users was possible in this pass, and no authenticated browser request was executed. Also test email search across page boundaries, display-name search, empty results, and account lookup failure handling before release. PR #6 remains draft and unmerged.


## Runtime-test access and Free-plan security limitation — 25 December 2026

A fresh Supabase organization/project check confirms the PAM organization is on the `free` plan and the project remains `ACTIVE_HEALTHY`. The current Security Issues check reports:
- One warning: leaked-password protection disabled.
- Twenty-two informational RLS-enabled/no-policy findings. The previously completed catalogue and privilege inspection found these tables inaccessible to `anon` and `authenticated` through direct table grants in the inspected snapshot; do not add public policies to silence the notices.

Supabase's current password-security documentation states that leaked-password protection is available on the Pro plan and above. Therefore this warning cannot be cleared on PAM's current Free plan by toggling a setting. Do not upgrade or incur recurring charges without the founder's explicit cost approval. As a no-cost interim measure, review the Email provider's available password settings and choose a strong minimum length and character requirements; this does not replace HaveIBeenPwned leaked-password screening.

The available connected Supabase operations in this engineering session can inspect and deploy Edge Function source and inspect database/project configuration, but do not provide a safe authenticated HTTP invocation/browser session for exercising the deployed functions. No user credentials or access tokens were requested or exposed. Accordingly, live CORS preflight, authenticated founder/ordinary-user, expired-session, direct REST/RPC, and >1,000-user pagination runtime tests remain unexecuted and must not be described as passed. Arrange these tests through an authorized browser/test harness using separate test accounts and never paste passwords, access tokens, service-role keys, or recovery codes into chat.

The source/configuration checks completed so far are not a substitute for runtime testing. Keep PR #6 draft and unmerged.
