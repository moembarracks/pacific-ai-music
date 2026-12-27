# PAM Global Creator Registration & Upload Programme — Implementation Plan

**Status:** Engineering plan; not a production implementation  
**Branch:** pam/global-creator-registration-policy  
**Repository:** moembarracks/pacific-ai-music

## Current verified baseline

- GitHub Pages project uses `index.html` and `app.js`.
- The current application centre contains a guided application form with creator registration, music rights, licensing, estate, cultural permission, complaint and dispute pathways.
- The guided application currently provides a local review/preview flow; it is not a verified account-registration service or secure submission backend.
- The current media preview explicitly states that files are previewed locally and are not uploaded or stored.
- Supabase is an intended backend foundation, but the production registration, payment-gated upload, royalty ledger and payout workflow must be independently verified and tested before they are represented as live.
- The default branch is `main`; the working changes for this policy are isolated on this feature branch.

## Product rules to implement

1. One stable creator identity may have multiple account roles, but must not multiply the free upload allowance through duplicate accounts.
2. Grant up to 50 free creative-content submissions per verified creator worldwide.
3. Qualifying Gospel and Christian uploads are free under the approved programme, subject to final founder-approved eligibility and fair-use rules.
4. Standard base tariff in PGK: photographs/images/posters K5; articles/documents/graphics K10; music/audio K20; standard video K20; long movies K50.
5. Same base tariff globally; show supported local-currency equivalents and disclose provider charges/taxes separately.
6. Payment must be verified server-side before a paid file is transmitted to PAM storage.
7. Account registration, profile maintenance, rights complaints, appeals and essential verification documents do not consume the creative-content allowance.
8. Track creator revenue and rights-owner allocations transparently using the approved 85/15 principle, with contract-specific rights splits supported.
9. Require originality, ownership, contributor, AI-tool and third-party-material declarations.
10. Record enforcement decisions and preserve a fair review/appeal path.

## Delivery phases

### Phase 0 — Governance and requirements
- Obtain founder approval of the policy, tariff mapping, Gospel eligibility, free-upload allowance and enforcement rules.
- Legal review of terms, privacy notice, copyright complaint handling, cultural permissions, international payments and relevant launch-market obligations.
- Define age eligibility, organisation accounts, authorised representatives, account closure, data retention and appeal timeframes.
- Define file-size, storage, streaming and fair-use limits using real operating-cost estimates.

**Exit criteria:** Signed-off product requirements and legal review notes.

### Phase 1 — Secure registration and identity
- Implement server-backed account creation and email verification.
- Create a stable creator profile linked to the authenticated user.
- Support individual, group, organisation and authorised representative account types.
- Add country, public creator profile and private contact details with data minimisation.
- Add verification status and secure evidence-review workflow.
- Enforce role-based access for creators, reviewers, finance and administrators.
- Add account recovery, session security, MFA readiness and audit events.

**Exit criteria:** Duplicate-account controls, access tests and secure verification workflow pass.

### Phase 2 — Creator policy declarations
- Build versioned acceptance records for creator terms and privacy notice.
- Capture originality, ownership, contributor shares, AI disclosure and third-party permissions.
- Capture special cultural permission and Gospel programme eligibility where applicable.
- Store form version, user, timestamp and submission reference.
- Provide correction and resubmission workflow without silently overwriting prior declarations.

**Exit criteria:** Declarations are persisted, retrievable and auditable.

### Phase 3 — Upload allowance and pricing engine
- Add a server-side creator allowance ledger.
- Grant no more than 50 standard free creative-content submissions per eligible creator.
- Ensure duplicate accounts cannot reset the allowance.
- Implement the Gospel eligibility rule as a separate reviewed entitlement.
- Add a central, versioned price catalogue with PGK base amounts.
- Convert to supported checkout currencies using a documented exchange-rate source and timestamp.
- Keep registration, complaints, appeals and verification documents outside the upload counter.

**Exit criteria:** Automated tests prove allowance and price decisions for multiple account types and countries.

### Phase 4 — Payment-before-upload
- Integrate an approved payment provider for supported markets.
- Create payment intents/orders server-side.
- Verify provider webhooks/signatures and transaction status on the server.
- Unlock upload authorisation only after confirmed payment or a valid free-upload entitlement.
- Use short-lived upload authorisations and private object storage.
- Prevent client-side/localStorage values from granting free uploads or marking payments as paid.
- Support failed, pending, duplicated, refunded and disputed payment states.

**Exit criteria:** No paid file can reach PAM storage without verified payment; replay and forged-client tests pass.

### Phase 5 — Content review and copyright enforcement
- Add submission status: draft, awaiting payment, uploaded, under review, approved, rejected, restricted and removed.
- Add reviewer queue, evidence references and reason codes.
- Add complaint intake, counter-response and appeal workflow.
- Implement warning history and documented enforcement decisions.
- Support urgent temporary restrictions while preserving evidence and appeal rights.
- Keep AI originality declarations and voice/identity impersonation flags available to reviewers.

**Exit criteria:** End-to-end rights review and appeal scenarios pass.

### Phase 6 — Royalty ledger and payouts
- Record revenue events against the correct work and creator.
- Apply the 85/15 standard split, with configurable rights-owner allocations inside the 85% pool.
- Separate upload fees, PAM commission, royalty liabilities, payment-provider charges, refunds and adjustments.
- Build immutable or append-only financial journal entries and reconciliation reports.
- Add creator statements, payout eligibility and finance approval workflow.
- Preserve the K50 minimum payout rule where approved and legally/practically supported.
- Never pay an unverified claimant or unauthorised estate representative.

**Exit criteria:** Finance can reconcile every revenue and payout event to provider records and creator statements.

### Phase 7 — Monitoring, privacy and operations
- Build creator dashboard for account status, upload allowance, content status, earnings and payouts.
- Build admin dashboard for account, security, content, rights and finance monitoring.
- Apply least-privilege roles, audit logging, encryption, retention and backup/recovery.
- Add alerts for suspicious signups, duplicate identities, payment abuse and account compromise.
- Test incident response and restore from an independent backup.

**Exit criteria:** Security review, privacy review and backup restoration test pass.

### Phase 8 — Pilot and worldwide rollout
- Run an internal test with test accounts and sandbox payments.
- Pilot with a small, invited creator group across selected supported countries.
- Validate currency display, payment settlement, content review, upload allowance and creator statements.
- Expand country/payment coverage only after local legal, tax, privacy and provider requirements are checked.
- Publish approved terms and pricing only after the founder authorises launch.

**Exit criteria:** Pilot acceptance, reconciled test transactions, support procedures and founder go-live approval.

## Required data model (proposed)

- `profiles`: authenticated user profile and private account details.
- `creator_accounts`: creator identity, type, country and verification status.
- `policy_acceptances`: policy version, acceptance timestamp and user.
- `creator_verifications`: verification status and secure evidence references.
- `creator_allowances`: allowance type, granted amount, used amount and programme version.
- `price_catalog`: content category, PGK base fee, effective dates and version.
- `submissions`: creator, content metadata, category, status and rights declarations.
- `payment_orders`: provider reference, amount, currency and payment state.
- `upload_authorisations`: short-lived, single-use upload permission.
- `rights_documents`: permission/licence evidence metadata and secure storage reference.
- `rights_reviews`: reviewer, decision, evidence and reason.
- `copyright_cases`: complaints, responses, investigation and appeals.
- `royalty_ledger`: revenue, allocations, commission, adjustments and payable balances.
- `payouts`: beneficiary, amount, currency, approval and provider transaction reference.
- `account_enforcement`: warnings, restrictions, bans and appeal outcomes.
- `audit_events`: privileged and financial actions.

All tables require appropriate ownership constraints, indexes, retention rules and row-level security. Never store raw card data, passwords or identity-document contents in ordinary application tables.

## Security and testing gates

- Row-level security: creators can read only their own private records and authorised public data.
- Server-side validation for country, pricing, allowance, payment, content state and creator identity.
- Webhook signature verification and idempotency for payments.
- No service-role keys or payment secrets in browser code or public GitHub files.
- Malware/file-type checks and upload size limits.
- Audit trail for admin changes and financial adjustments.
- Automated tests for duplicate accounts, 50-upload boundary, Gospel eligibility, exchange rates, failed payments, repeated webhooks, refunds, rights disputes and royalty arithmetic.
- Independent backups and tested restoration.
- Security scans and dependency review before release.

## Current scope boundary

This branch adds policy and implementation planning documents only. It does not yet activate secure registration, database records, payment processing, file storage, upload gating, royalty calculation or payout execution. Do not describe those functions as live until the corresponding phases are implemented and tested.

## Founder decisions still required

- Confirm final fee-to-content-category mapping and whether long-film fees have file-size/duration tiers.
- Confirm the exact eligibility definition and any fair-use limits for Gospel/Christian uploads.
- Confirm age and organisation/representative registration rules.
- Confirm whether the 50 allowance counts each individual file, each work/release, or a submission bundle.
- Confirm any exchange-rate source and whether processing fees are passed through or absorbed.
- Approve final warning, suspension, ban and appeal timeframes.
- Approve launch countries and payment providers after compliance checks.
