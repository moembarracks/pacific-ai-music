# PAM Secure Edge Function Stage

These Edge Functions are an authenticated request layer for creator consent and AI-production request submission. They are deliberately **not** a provider execution or payment system.

## Functions

- `create-creator-consent`: derives the creator ID from the verified Supabase access token and records a consent row.
- `submit-production-request`: derives the creator ID from the verified token and submits a request linked to an existing consent. Database RLS validates ownership, active consent, asset category, and permission scope.

Both functions use the caller's public/anon Supabase key plus their own bearer token. They do not use the service-role key. The database remains the authority for row-level access. JWT verification is explicitly enabled in `supabase/config.toml`.

## Required deployment configuration

1. Create a Supabase project owned and controlled by PAM. Do not use a personal test project as the permanent production owner.
2. Apply the two migrations in timestamp order:
   - `202612170001_secure_membership_foundation.sql`
   - `202612190001_creator_consent_and_production_requests.sql`
3. Set Edge Function secrets/configuration:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `PAM_ALLOWED_ORIGINS` as a comma-separated exact origin allowlist, for example the approved PAM production origin and the approved Vercel preview origin during testing. Do not include paths or trailing slashes.
4. Deploy:
   - `supabase functions deploy create-creator-consent`
   - `supabase functions deploy submit-production-request`
5. Enable email confirmation and test using two separate test accounts.

## Required negative tests

- Missing, expired, malformed, or invalid JWT must be rejected.
- An origin not in `PAM_ALLOWED_ORIGINS` must be rejected.
- A creator must not be able to create a consent or request for another user ID (the API does not accept a creator ID).
- A request without a matching, unrevoked consent must be rejected by database RLS.
- A creator must not be able to approve, complete, revoke, or execute a request through these functions.
- Oversized or malformed JSON must be rejected.
- No provider request, upload, payment, or credit spend may occur.

## Important deployment boundary

These files are committed source code only. They are not deployed by a GitHub/Vercel website deployment. PAM must first supply a PAM-controlled Supabase project and configure its secrets. No API keys should be pasted into ChatGPT or committed to GitHub. Provider execution, identity/rights verification, moderation, admin review, quotas, and spending remain disabled until separately designed, tested, and authorised.
