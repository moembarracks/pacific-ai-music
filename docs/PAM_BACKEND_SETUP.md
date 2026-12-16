# PAM Upgrade 28.0 — Secure Membership Foundation

## What this commit establishes

This is the first backend foundation for PAM membership and monetization. It defines:

- Private member profiles.
- A plan catalogue (plans remain inactive until PAM approves prices).
- Subscription records.
- Marketplace sale records with an auditable 85/15 split.
- Creator payout records.
- Row Level Security (RLS) so members can read only their own records.
- A server-verified Creative Lab access function.
- Founder access based on trusted authentication app metadata, not a browser flag.

## Important: not live payment processing

The current public PAM site is hosted on GitHub Pages. GitHub Pages is static hosting and cannot safely keep provider secrets, verify payment webhooks, or enforce paid access on its own.

This migration is a database foundation only. It does not create a live login system, charge users, activate subscriptions, pay creators, or protect the existing static Creative Lab section by itself.

## Deployment sequence

1. Create a PAM-owned Supabase project under an account controlled by PAM.
2. Keep project ownership and billing access under PAM's authorised control.
3. Apply `supabase/migrations/202612170001_secure_membership_foundation.sql` using the Supabase SQL migration workflow.
4. Enable email authentication and configure email confirmation and password recovery.
5. Assign the verified founder role only from trusted server-side Admin API code by setting `app_metadata.pam_role = founder`. Never put the service-role key in website JavaScript.
6. Build and deploy server-side Edge Functions for registration/profile provisioning, checkout creation, provider webhook verification, subscription status changes, and payout review.
7. Choose a payment provider that supports PAM's PNG operating and payout requirements. Do not publish plan prices or collect money until provider settlement, refunds, chargebacks, taxes, fees, and creator payout flows are tested.
8. Connect the website to the backend only after the above checks pass.

## Financial rules

- Marketplace sales: 85% creator / applicable rights-owner pool and 15% PAM commission.
- Subscription revenue is a separate PAM service revenue stream; it is not automatically subject to the marketplace 85/15 split.
- Keep creator funds and company funds separately accounted for.
- Store monetary amounts in minor units (for example, toea for PGK) and always store the currency.
- Do not store card numbers, CVVs, passwords, or payment-provider secrets in PAM tables.
- The existing K50 minimum payout policy must be checked against verified available balances and provider fees before payout is enabled.

## Security rules

- Never trust a role, payment status, or subscription status supplied by browser JavaScript.
- Never store privileged service keys in `index.html`, `app.js`, or any public GitHub file.
- Provider webhooks must be signature-verified server-side and idempotent.
- All financial writes must happen server-side after verification.
- Keep audit logs for membership, payment, refund, dispute, and payout changes.

## Next engineering milestone

Implement and test the Supabase Edge Functions and authentication flow, then connect a provider only after its PNG support and settlement terms are confirmed.
