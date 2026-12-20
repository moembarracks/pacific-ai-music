# PAM Finance Foundation — Engineering Status

**Date:** 21 December 2026  
**Supabase project:** Pacific AI Music (sycgvjajtpbolhtvuinl)  
**Status:** Core ledger schema and two hardening migrations are deployed and transaction-tested; the base schema still needs a canonical tracked migration, and this is not yet an operational accounting system.

## What was created

Five tables in the non-public `private` schema:

| Table | Purpose |
|---|---|
| `pam_finance_periods` | Open/closed accounting periods with date boundaries |
| `pam_finance_accounts` | Chart-of-accounts structure, account type and normal balance |
| `pam_finance_journals` | Journal header, journal date, currency, source reference, posting status and reversal link |
| `pam_finance_journal_lines` | Debit/credit lines stored in integer minor units |
| `pam_finance_journal_events` | Append-only journal creation/posting event history |

## Controls implemented

- Supported currencies are explicitly limited to PGK and USD. A journal is single-currency; no implicit currency conversion is performed.
- Amounts are stored as integer minor units, not floating-point values.
- A journal can only be posted when it has at least two lines and total debits equal total credits, with a positive total.
- Posting is blocked when the journal date is outside its open accounting period or a line uses an inactive account.
- A posting actor is required.
- Posted journal headers and lines cannot be changed. Corrections must be recorded as a separate reversal journal, not by silently editing history.
- Journal event history is append-only.
- Service-role table privileges no longer permit deletion of journal headers/lines or updates/deletions of journal event history; a database trigger also blocks journal-header deletion.
- A reversal can be posted only when it references an existing posted journal in the same currency and exactly reverses the original amounts by account.
- RLS is enabled on all five tables.
- `anon` and `authenticated` have no table privileges. Access is reserved to the trusted server-side `service_role`; never expose its key in a browser.
- Indexes cover journal dates, periods, journal lines, and finance event/actor foreign keys.

## Verification completed

A database transaction test created temporary test accounts, an open period and two journals, then rolled the entire test transaction back.

- Balanced two-line journal: posting succeeded.
- Attempt to change a posted journal line: rejected.
- Unbalanced journal: posting rejected.
- Exact reversal of a posted journal: posting succeeded.
- Reversal with mismatched amounts: posting rejected.
- Attempt to delete a journal header: blocked by the database trigger.
- Test fixtures: rolled back; no test accounting records were retained.
- Privilege/RLS check: all five core ledger tables have RLS enabled; `anon` and `authenticated` cannot SELECT; `service_role` cannot delete journal headers/lines or update/delete journal event history.
- Final transaction test confirmed zero persisted journals, lines or journal events; all test fixtures were rolled back.
- Security/performance advisors were re-run. The new finance foreign-key index findings were addressed. Remaining advisor notices include existing items and intentional RLS-without-client-policy findings on private tables.

## Deliberately not enabled

- No chart-of-accounts entries have been invented or seeded.
- No 85/15 split is automatically posted. It remains the agreed proposed commercial rule and must be applied only under the executed creator agreement and approved event mapping.
- The proposed 2% copyright-protection charge is not configured or deducted. Its legal basis, payer, calculation base, destination and disclosure remain unresolved.
- No sales, subscription or payout records have been imported into the ledger.
- No invoices, receipts, bank reconciliation, payment collection, refunds, creator payouts or official financial statements are active.
- No browser or customer-facing access is granted to this finance schema.

## Important engineering follow-up

The five core ledger tables were originally iterated directly against the hosted database, so their base CREATE TABLE definitions are still absent from the formal migration history. Two subsequent hardening changes are now tracked in hosted migration history: 20261220184138_pam_finance_ledger_immutability_hardening and 20261220184211_pam_finance_reversal_integrity_controls. The project has 15 listed migrations in total. The local Supabase CLI is not installed in the current engineering environment, so the canonical baseline migration still needs to be generated through the supported CLI workflow and reconciled before production rollout. The two hardening migrations do not retroactively make the original table creation migration-tracked.

## Next phase

1. Confirm chart-of-accounts structure with a qualified PNG accountant/bookkeeper before seeding account codes.
2. Add a controlled server-side journal posting service with explicit finance-role authorization and approval/audit checks.
3. Map verified payment-provider events to ledger postings only after PAM's company, bank account, provider and compliance onboarding are ready.
4. Build statements and PDF/DOCX/XLSX reports from the verified ledger, not from illustrative dashboard numbers.
5. Add customer-service cases and consent-aware messaging only after finance access boundaries and staff roles are in place.

## Re-check and additional ledger hardening — 21 December 2026

### Examination findings
- The original five ledger tables were present in the hosted database with RLS enabled and no direct anon or authenticated table privileges.
- The private schema has no client policies for these tables by design; it is not exposed as a public client data surface.
- Before this hardening, the trusted server-side service_role still held DELETE on journal headers/lines and UPDATE/DELETE on journal events. The journal header had no delete trigger. These were unnecessary deletion/edit paths for permanent accounting history.
- The original posting guard balanced debit/credit totals, enforced open accounting periods, required an actor, and blocked posting with inactive accounts. It did not yet prove that a reversal exactly matched the original journal.

### Changes executed and recorded
- Migration 20261220184138_pam_finance_ledger_immutability_hardening: revoked service-role deletion of journal headers and lines; revoked service-role update/delete of journal event history; added a database trigger that rejects journal-header deletion.
- Migration 20261220184211_pam_finance_reversal_integrity_controls: strengthened posting validation so a reversal must reference an existing posted journal, use the same currency, and reverse the exact debit/credit totals by account.
- These are hosted migrations 14 and 15 in the current migration list. The original five-table foundation still needs its canonical baseline migration.

### Verification after hardening
- A correct reversal transaction posted successfully.
- A balanced but amount-mismatched reversal was rejected.
- A journal-header delete attempt was rejected.
- Privilege checks returned false for service-role journal DELETE, line DELETE, event UPDATE and event DELETE.
- Privilege checks returned false for authenticated and anonymous SELECT on the journal table.
- Test transactions rolled back; persisted journal, line and event counts are all zero.
- Supabase project checks still report leaked-password protection disabled. Other informational findings include private RLS-enabled/no-policy tables (intentional server-only boundaries) and existing performance warnings on public tables.

### Current limitations
- No authenticated finance-role workflow or controlled posting Edge Function exists yet.
- No chart-of-accounts entries are seeded; accountant review is still required.
- No customer-facing statements, PDF/DOCX/XLSX report engine, payment integrations or official financial statements are active.
- The base ledger schema still needs a canonical CLI-generated migration and drift reconciliation. The Supabase CLI was not available in the current environment, so this step has not been claimed complete.


## Founder-only journal posting service — 21 December 2026

### Deployed backend
- Added hosted migration 20261220184327_pam_finance_founder_journal_posting_service.
- Added public RPC function pam_finance_post_journal. It is SECURITY DEFINER with a fixed search_path, but EXECUTE is revoked from PUBLIC, anon and authenticated and granted only to service_role. It independently verifies the supplied actor against auth.users: the account email must be the configured founder email and raw app metadata must contain pam_role=founder.
- Deployed Edge Function pam-finance-journal version 1 with verify_jwt=true. It validates the caller's access token, requires the existing founder identity and role, validates journal fields and amounts, and calls the restricted database RPC using the server-side service key. The service key is not sent to the browser.
- The posting RPC creates the journal header, inserts all lines, posts the journal, triggers the journal event record and writes a founder audit event in one database transaction. A failure rolls the entire operation back.
- The service accepts PGK/USD and integer minor-unit values only. It does not calculate the 85/15 split, apply the unresolved 2% charge, contact a payment provider, transfer funds or create payouts.

### Verification
- Database transaction test successfully posted a balanced journal through the RPC and successfully posted an exact reversal.
- An invalid reversal was rejected.
- The test transaction was rolled back; journal, line and finance audit test records did not persist.
- Function privilege checks confirm service_role can execute the RPC, while authenticated and anon cannot.
- Edge Function deployment is ACTIVE with JWT verification enabled. A live signed-in browser/API invocation and frontend integration have not yet been performed; do not treat the endpoint as a finished finance user interface.

### Current release boundary
- Founder-only backend posting service deployed; no finance screen is connected to it yet.
- No live accounting records have been entered and no official financial report is generated.
- The base ledger tables still need their canonical migration baseline and drift reconciliation. The current hosted migration history lists 16 migrations, including the three recent finance hardening/posting migrations.


## Founder Finance Management Centre — initial live-data workspace — 21 December 2026

### Backend read service
- Hosted migration `20261220184355_pam_finance_founder_overview_read_service` adds `public.pam_finance_founder_overview(uuid)`.
- The RPC independently verifies the founder identity and app_metadata role, uses a fixed search_path, and is executable only by service_role; authenticated and anon execute privileges are false.
- Deployed Edge Function `pam-finance-overview` version 1 with JWT verification enabled. It validates the bearer token against Supabase Auth, confirms the founder email and app_metadata role, and returns a no-store JSON snapshot using the server-only service key.
- The read model returns accounting periods, chart of accounts, posted journal totals by PGK/USD, up to 25 recent journals, budget proposals, expense requests, savings policy proposals and a payroll record count. It does not expose bank account numbers or payment credentials.

### Website workspace
- Added a founder-only Finance Management Centre to `index.html` under Administration > Financial oversight.
- It uses the existing PAM Supabase sign-in session, checks the founder app_metadata role, and calls the protected overview Edge Function.
- It displays actual backend data only: periods, accounts, journal history, budgets and expense requests. Empty collections are labelled as no records; no sample or forecast numbers are fabricated.
- Ordinary visitors see only a sign-in gate; financial data is not embedded in page source or sent to non-founder sessions.
- Added a manual refresh control. This initial version is a read-only overview; it does not create periods/accounts, post transactions, approve budgets, make payments, or export official reports.

### Verification and release status
- Direct SQL call to the founder overview RPC returned current stored records, including the existing draft Managing Director discretionary budget proposal (PGK 1,000/month) and draft 10% NDB reserve savings policy. Both remain proposals, not approved or active authorisations.
- RPC grants verified: service_role EXECUTE true; authenticated and anon EXECUTE false.
- Edge Function `pam-finance-overview` is ACTIVE with `verify_jwt=true`.
- HTML static validation: one Finance Management Centre section, one associated module script, no duplicate HTML IDs.
- GitHub Pages workflow for the website commit was still in progress at the time of this status update. The public page and signed-in browser/API flow have not yet been independently tested on a real device.
- The base five-table finance schema still lacks its canonical baseline migration. This workspace does not remove that release blocker.

### Next build slice
1. Validate live founder sign-in and the overview endpoint from the hosted website on Android.
2. Add controlled accounting-period and chart-of-accounts setup workflows, with human confirmation and audit history.
3. Add a secure journal-entry form connected to the existing posting service.
4. Build PDF, DOCX and XLSX export generation from authorised records, with human review and report history.
