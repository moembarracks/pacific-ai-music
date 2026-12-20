# PAM Security Control Baseline and Activation Checklist

**Status:** Initial read-only security assessment completed 20 December 2026. This document records the current baseline and the controlled implementation sequence. It does not itself activate controls.

## 1. Security objectives

PAM must protect creator accounts, private media, ownership and release approvals, payment evidence, royalty records, personal information, and sponsor confidence. Controls must be enforced by trusted server/database systems, not by browser-only checks.

## 2. Initial Supabase assessment

Project: **Pacific AI Music**  
Project reference: `sycgvjajtpbolhtvuinl`  
Region: `eu-west-1`  
Database: PostgreSQL 17  
Assessment date: 20 December 2026

### Findings

- Supabase Security Issues reported **Leaked Password Protection Disabled** (warning). Supabase documents this feature as available on Pro plan and above. Check the project's current plan before trying to enable it; on Free, use the available password-strength controls and record this as a plan-gated limitation.
- Row Level Security (RLS) is enabled on the inspected public PAM tables.
- Seven public tables were reported with RLS enabled but no policies: content access logs, content assets, content entitlements, content rights events, content works, founder audit log, and release approvals. The initial grants inspection showed no direct `anon` or `authenticated` table grants for these server-controlled tables. This appears intentional and is safer than adding broad client policies. Keep them server-only unless a documented access requirement is approved.
- Six private-schema tables were also reported as RLS-enabled with no policies. Keep the private schema unexposed and do not add client grants or permissive policies merely to silence the advisory.
- Existing client grants were limited to SELECT on user-scoped profiles, subscriptions, creator applications, creator payouts and creator sales; public/anon SELECT on active plans. Existing policies inspected restrict member records by `auth.uid()`, and creator application insertion checks ownership and required declarations.
- The founder audit log currently has no direct client table grant or client policy. Preserve this server-controlled design.
- One profile row existed at assessment time. No personal row contents were read.

### Important assessment limits

This was a read-only database/policy/grant inspection plus Supabase Security Issues check. It did not test real sign-in, password reset, email confirmation, MFA, storage object access, Edge Function authorization, payment webhooks, backup restoration, or live user journeys. A clean or limited advisor result is not proof that the complete platform is secure.

## 3. Mandatory account security controls

1. Enable leaked-password protection and require strong passwords.
2. Keep email confirmation enabled for production accounts; verify the live PAM redirect URL and recovery redirect URL.
3. Enable MFA for founder and privileged staff accounts. Require MFA for any future finance, rights-review, moderation, and administration roles where supported.
4. Use least-privilege role assignment. Never grant founder/admin status from editable user metadata or browser-supplied fields.
5. Keep service-role and secret keys out of HTML, JavaScript bundles, GitHub, screenshots, and public repositories. Frontend code may use only the publishable/legacy anon key.
6. Use short-lived sessions appropriate to risk; revoke sessions when an account is compromised or access is removed.
7. Provide secure password reset, account recovery, login throttling/abuse protection, and documented account-compromise response.

## 4. Database and API access controls

1. Keep RLS enabled on every table in exposed schemas.
2. Every client-accessible table must have narrowly scoped policies for each required operation. Authentication alone is not authorization; policies must enforce ownership or an approved role.
3. Do not create blanket policies such as “all authenticated users can read/write”.
4. For UPDATE policies, use both ownership checks in USING and WITH CHECK so a user cannot transfer a row to another user.
5. Keep payment, payout, royalty, rights-review, audit, and release-approval mutations server-controlled. Do not allow clients to set paid status, payout status, royalty totals, creator ownership, moderation decisions, or administrator privileges.
6. Keep private schema objects unexposed. Do not grant client roles access without a reviewed use case.
7. Avoid SECURITY DEFINER functions unless strictly necessary; place privileged functions outside exposed schemas, validate the authenticated actor, restrict EXECUTE grants, and review search_path.
8. Use server-side validation, parameterized SQL, idempotency keys, and immutable audit events for sensitive operations.

## 5. Storage and content protection

- Store original media in private buckets by default.
- Enforce object-level authorization on every upload, preview, stream, download, and share action.
- Use short-lived signed URLs only after the server verifies the user's entitlement and the creator's release permissions.
- Validate MIME type, file size, extension, ownership, and malware/content-review status server-side.
- Do not rely on hidden buttons, JavaScript flags, localStorage, or a client-side “payment successful” value as proof of payment.
- Keep downloading, external sharing, embedding, and commercial licensing disabled unless the rights owner explicitly authorises them and the applicable entitlement is valid.

## 6. Payments, royalties and audit controls

- Verify payment provider webhooks server-side, including signature, amount, currency, order reference, and idempotency.
- Never unlock paid uploads or paid content from a browser redirect alone.
- Keep upload fees, platform commission, creator royalties, refunds, chargebacks, and payout transactions separately recorded.
- Maintain append-only audit trails for privileged actions, rights decisions, payment state changes, payout approvals, and account enforcement.
- Require a second-person review for high-value payouts and sensitive ownership/rights transfers when staffing allows.
- Reconcile provider settlements to PAM's ledger before marking payouts paid.

## 7. Monitoring, privacy and incident response

- Record security-relevant events: sign-in failures, account recovery, MFA changes, role changes, upload authorisations, rights decisions, payment events, payout approvals, and enforcement actions.
- Limit monitoring to PAM systems and platform activity; do not covertly monitor users' personal devices or private communications.
- Restrict staff access by role; log privileged access; encrypt sensitive data; maintain tested backups and a restoration procedure.
- Define retention/deletion periods and a process for access, correction, complaint, appeal, and suspected account compromise.
- On a suspected breach: contain access, preserve logs, rotate exposed credentials, assess affected data, notify appropriate parties as legally required, and document corrective actions.

## 8. Controlled activation order

### Phase A — Immediate dashboard settings
- [ ] Check the Supabase plan. If Pro or above, enable leaked-password protection under Authentication → Sign In / Providers → Email. If on Free, set a strong minimum password length (at least 8; PAM target 12+) and require mixed character types, then record the plan-gated warning.
- [ ] Confirm email confirmation and production redirect URLs.
- [ ] Enable MFA on founder/privileged accounts.
- [ ] Review Auth rate limits, abuse protection and session settings.

### Phase B — Technical security review
- [ ] Inspect every Edge Function for authentication, role checks, input validation and secret handling.
- [ ] Inspect Storage buckets and object policies; verify private-by-default behaviour.
- [ ] Review every RLS policy and table grant, including private schemas and views.
- [ ] Confirm privileged functions do not expose SECURITY DEFINER execution to public roles.
- [ ] Check GitHub history and deployed frontend for secrets.

### Phase C — Verification tests
- [ ] Anonymous user cannot read private creator, finance, rights or media data.
- [ ] Creator A cannot read or change Creator B's profile, application, work, assets, entitlements, sales or payouts.
- [ ] Creator cannot mark their own payment, payout, rights review, or release approval as complete.
- [ ] Unpaid/expired/refunded/disputed access cannot unlock paid content.
- [ ] Unauthorised download/share/embed requests are denied and logged.
- [ ] Founder/admin operations require server-verified privileged role and MFA.
- [ ] Password reset, email confirmation, sign-out and session revocation work on the live PAM URL.

### Phase D — Release gate
- [ ] Security issues rechecked and findings resolved or formally accepted.
- [ ] Negative access tests pass.
- [ ] Backup restoration tested.
- [ ] Founder reviews and approves the production release.
- [ ] No schema, policy, or live-site changes are merged without review and rollback plan.

## 9. Current implementation boundary

The existing Supabase database already contains foundational PAM profile, subscription, creator application, marketplace, payout, content-rights, access-log, and audit structures. This assessment does not certify them as production-ready. No database policies, authentication settings, storage policies, payment settings, or live website code were changed during this assessment.

**Founder approval is required before any production-impacting policy, schema, authentication, storage, payment, or deployment change.**

Supabase references: [Password security](https://supabase.com/docs/guides/auth/password-security) · [Production security checklist](https://supabase.com/docs/guides/security/production-checklist).
