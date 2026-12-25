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
