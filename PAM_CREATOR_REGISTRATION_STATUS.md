# PAM Creator Registration Upgrade 3 — Delivery Status

Date: 21 December 2026
Status: Secure creator-application intake connected in the website; physical/browser end-to-end verification remains outstanding.

## Delivered

- The consolidated seven-path application remains available for previews. Only the Creator Registration & Verification pathway is connected to secure submission in this upgrade; music submission, licensing, estate, cultural permissions, complaints and disputes remain preview-only.
- Creator registration now collects creator type, identity-document type (type only; no ID number or document upload), creator biography, genre, portfolio link, contact details and AI-tool disclosure.
- Required declarations cover identity accuracy, original/authorised creative work, rights/permissions, AI disclosure and application terms/privacy acknowledgement.
- Secure submission is shown only after the applicant signs in and confirms their email address.
- The contact email entered on the form must match the confirmed PAM account email.
- The browser submits through the existing Supabase client to `public.pam_creator_applications`; it does not use a service-role key.
- RLS requires `user_id = auth.uid()`, submitted status, original-work and rights declarations, and valid AI disclosure. Applicants can read only their own application records. The review-history table remains private.
- Application status is created as `submitted` by the database default. The client cannot set approval status or timestamps.
- The UI clearly states that receipt is not approval, publication, licensing or a promise of income.

## Database mapping

- Creator type is mapped to the permitted application categories: `individual_artist`, `band`, `choir`, `church`, `cultural_group`, or `organisation`.
- Genre is stored as a text array; portfolio, phone, applicant name, creator subtype and verification-document type are stored in the structured `creator_links` JSON object.
- AI tool names are stored only when AI use is declared. The AI compliance declaration is required by the table constraint for AI-assisted applications.
- No identity document numbers, document images, passwords, banking details or payment data are collected by this form.

## Verification completed

- Confirmed the `pam_creator_applications` schema, allowed category values, column constraints, RLS policies and authenticated INSERT column grants directly in Supabase.
- Confirmed the existing application table currently contains zero rows; no fake/test creator records were added.
- Confirmed the website source contains one secure-submit control, one submission status region, the required AI and rights declaration controls, email-confirmation checks and the Supabase insert call.
- GitHub Security Checks workflow for the latest website commit was still running at the time of this record.

## Required before public onboarding

1. Complete a real test using a dedicated test account with confirmed email, then verify that the applicant can read their own record and cannot read another applicant's record.
2. Test missing declarations, mismatched email, AI disclosure omissions, duplicate clicks and expired sessions.
3. Add a secure, separately permissioned human review console and append-only review events before reviewers can approve or reject applications.
4. Publish and link the final reviewed creator terms and privacy notice; the current checkbox captures acknowledgement and a version string, but this document does not itself constitute a completed legal review.
5. Add abuse monitoring and a practical duplicate/spam submission control before wide public use.
6. Keep identity-document collection out of this form until a dedicated secure verification workflow, retention schedule and authorised access process are approved.

## Important boundaries

- This is a secure application intake, not automated artist verification or approval.
- No identity checks have been completed merely because an applicant selects a document type.
- No creator content is published and no creator payment, royalty, licence or payout is activated by submitting this application.
- Public launch and legal/compliance readiness are not certified by this engineering change.
