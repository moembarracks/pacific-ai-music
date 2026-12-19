# PAM Finance Foundation — Engineering Status

**Date:** 20 December 2026  
**Supabase project:** Pacific AI Music (sycgvjajtpbolhtvuinl)  
**Status:** Database foundation created and transaction-tested; not yet an operational accounting system.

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
- RLS is enabled on all five tables.
- `anon` and `authenticated` have no table privileges. Access is reserved to the trusted server-side `service_role`; never expose its key in a browser.
- Indexes cover journal dates, periods, journal lines, and finance event/actor foreign keys.

## Verification completed

A database transaction test created temporary test accounts, an open period and two journals, then rolled the entire test transaction back.

- Balanced two-line journal: posting succeeded.
- Attempt to change a posted journal line: rejected.
- Unbalanced journal: posting rejected.
- Test fixtures: rolled back; no test accounting records were retained.
- Privilege/RLS check: all five tables have RLS enabled; `anon` and `authenticated` cannot SELECT or INSERT; trusted `service_role` can SELECT.
- Security/performance advisors were re-run. The new finance foreign-key index findings were addressed. Remaining advisor notices include existing items and intentional RLS-without-client-policy findings on private tables.

## Deliberately not enabled

- No chart-of-accounts entries have been invented or seeded.
- No 85/15 split is automatically posted. It remains the agreed proposed commercial rule and must be applied only under the executed creator agreement and approved event mapping.
- The proposed 2% copyright-protection charge is not configured or deducted. Its legal basis, payer, calculation base, destination and disclosure remain unresolved.
- No sales, subscription or payout records have been imported into the ledger.
- No invoices, receipts, bank reconciliation, payment collection, refunds, creator payouts or official financial statements are active.
- No browser or customer-facing access is granted to this finance schema.

## Important engineering follow-up

The schema was iterated directly against the hosted database through the database SQL interface. The current database migration history does not yet contain a formal migration for these five tables. Before production rollout, the canonical migration must be generated and checked into the repository using the supported Supabase CLI migration workflow, then verified against the hosted schema. This is a required release-control task, not a claim that migration tracking is complete.

## Next phase

1. Confirm chart-of-accounts structure with a qualified PNG accountant/bookkeeper before seeding account codes.
2. Add a controlled server-side journal posting service with explicit finance-role authorization and approval/audit checks.
3. Map verified payment-provider events to ledger postings only after PAM's company, bank account, provider and compliance onboarding are ready.
4. Build statements and PDF/DOCX/XLSX reports from the verified ledger, not from illustrative dashboard numbers.
5. Add customer-service cases and consent-aware messaging only after finance access boundaries and staff roles are in place.