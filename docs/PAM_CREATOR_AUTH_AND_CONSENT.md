# PAM Creator Authentication, Consent and Production Guardrails

## Stage status

This stage adds a database migration for creator permission records and AI production request queues. It is a schema foundation only. It does not create or deploy a Supabase project, enable sign-in, upload media, call HeyGen/D-ID, approve jobs, or spend money.

## Migration

Apply `supabase/migrations/202612190001_creator_consent_and_production_requests.sql` only inside a Supabase project controlled by PAM.

It creates:

- `pam_creator_consents`: records the authenticated creator, asset category (likeness, voice, music, script), rights basis, permitted production scope, consent text version, grant time and revocation time.
- `pam_ai_production_requests`: a creator-owned request queue referencing a matching consent record.
- Row Level Security policies so creators can read their own records and submit only their own consent-backed requests.
- A rule that browser-submitted jobs can only enter as `submitted`; the browser cannot approve, complete, or execute them.

## Important limits

- This is not identity verification. Supabase email confirmation proves control of an email address, not a person's legal identity or ownership of a face, voice, or music.
- Consent is recorded, but PAM must still verify rights where the uploader is not the rights-holder.
- Consent revocation, moderation decisions, approval, provider execution, cost tracking and status changes must be performed by trusted server-side code.
- No public upload bucket or provider endpoint is created by this migration.
- The current HeyGen/D-ID production switch remains disabled and spending remains disabled.

## Safe deployment order

1. Create/confirm a PAM-controlled Supabase project and enable email confirmation.
2. Review and apply the existing membership foundation migration first.
3. Apply this migration second.
4. Test with two separate test accounts: each creator must see only their own profile, consent records and requests.
5. Confirm a creator cannot submit a request without a matching unrevoked consent, cannot submit for another user, and cannot set a request to approved/completed.
6. Implement server-side identity/rights review, consent revocation, quotas and approval workflow before any provider integration.
7. Do not enter service-role keys in public website files or chat.

## Creator promise

PAM must obtain clear, specific permission for the use of a person's likeness, voice, music and scripts. Permission for one purpose must not silently authorise another. Creators retain their underlying rights subject to the agreements they expressly accept with PAM.
