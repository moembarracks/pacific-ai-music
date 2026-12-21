# PAM People, Community & Alathreem — Foundation design

**Status:** Development foundation only. No production database changes, live member records, AI provider, payments, or public navigation changes are included in this branch.

## Existing database findings
Supabase already contains `public.pam_profiles` linked to `auth.users`, creator applications, plans, subscriptions, marketplace sales, payouts, founder audit log, protected content/rights tables, and private finance tables. Do not create duplicate login, profile, subscription, finance, or rights systems.

## Proposed domains — pending detailed policy review
Reuse existing authentication and profile foundations. Add only missing purpose-specific tables after inspecting columns, grants, RLS policies, triggers and function dependencies: artist extended profiles and verification state; viewer preferences and privacy settings; artist follows; supporter relationships and consent; Alathreem knowledge versions, evaluations, feedback and escalations. Keep identity evidence and private support records in restricted storage/tables with retention rules. Reuse existing commerce, creator application and audit facilities.

## Authorization rules
1. Roles are server-controlled (trusted app metadata or protected role table), never user-editable `user_metadata`.
2. Every exposed table has RLS and explicit least-privilege policies. Authentication alone is not authorization.
3. Artists see their own private records and approved aggregate audience insights, never individual listener identities.
4. Viewers read/change only their own preferences, history and privacy settings.
5. Supporters see only their own support records. Public contribution display requires explicit opt-in.
6. Alathreem has no direct database superuser access. A server-side tool layer checks caller, task, scope and minimum required fields.
7. Founder actions require verified privileged role, audit events and step-up authentication for high-impact operations. AI never approves payouts, rights transfers, bans or legal/financial decisions.
8. Never store card numbers, CVV, passwords, provider secret keys or bank login credentials in PAM tables or browser code. Store provider references and minimal transaction metadata only.
9. Private views use `security_invoker = true` where appropriate; privileged functions are narrowly scoped and reviewed.
10. Provide consent, export, correction, deletion and retention pathways, subject to legal and financial record obligations.

## Alathreem governance
- Versioned PAM knowledge with owner, review date and source of truth.
- Human-reviewed English and Tok Pisin content for legal, rights, financial and safety topics.
- Never claim a payment, verification, licence or refund succeeded without a trusted backend result.
- Escalate uncertain or high-impact decisions to human support.
- Never expose another person's profile, messages, identity evidence, transaction details or private listening history.
- Keep provider credentials server-side; log tool name and authorization outcome, not unnecessary conversation content.

## Release gates
Inspect schema, grants, RLS, triggers, views, RPCs and Edge Functions before migrations. Test anonymous/viewer/artist/supporter/founder access, cross-account access, role escalation and data leakage. Run Supabase advisors, confirm backups and rollback, then review before merge/deploy. No public marketing before security and publication review.

## Current branch artifact
The prior artist intelligence prototype is retained in this branch. The people/community page is a read-only concept preview with no live integrations.
