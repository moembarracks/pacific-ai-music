# Pacific AI Music — Website Architecture Register

**Repository:** `moembarracks/pacific-ai-music`  
**Primary files:** `index.html`, `app.js`  
**Purpose:** Controlled reorganisation of the existing PAM website without losing features, IDs, authentication, rights checks, or existing work.

## Engineering rules

1. Preserve existing feature functionality and database integrations.
2. Keep stable element IDs unless a verified replacement and compatibility alias are provided.
3. Do not delete repeated-looking features until their forms, scripts, permissions, and data dependencies have been compared.
4. Keep public music discovery separate from private creator, member, and founder functions.
5. Keep founder-only controls protected by server-side permissions; hiding a link is not security.
6. Test direct links, mobile layout, sign-in, access restrictions, and existing forms after each structural change.
7. Make changes in small commits and verify the committed files before proceeding.

## Target information architecture

| Area | Purpose | Main entry |
|---|---|---|
| Home | Mission, public introduction, service directory | `#pam-home` |
| Music & Entertainment | Music catalogue, discovery, genres, artists, videos and charts | `#music-marketplace` |
| Creator Centre | Registration, verification, submissions, creator tools and AI production | `#pam-application-centre` |
| Artist Dashboard | Creator workspace, profiles, analytics, earnings and notifications | `#pam-creator-dashboard` |
| Licensing & Business | Licence types, requests, payments, copyright and rights review | `#licensing-payments` |
| Community & Members | Listener/member experience, support and member account | `#pam-community-suite` |
| Administration | Founder oversight, operations, safety, audit and launch readiness | `#pam-administration` |

## Existing section inventory

The following inventory records the existing static sections in their current source order. It is an audit register, not a claim that all sections are production-ready.

| Source order | Existing ID | Current heading | Proposed area |
|---:|---|---|---|
| 1 | `pam-global-page-finder` | Global page finder | Shared navigation |
| 2 | — | Banner | Home |
| 3 | — | Your Music. Your Rights. Your World. | Home |
| 4 | `pam-service-directory` | Where would you like to go? | Home |
| 5 | `about` | Music Without Borders | Home |
| 6 | `artists` | For Pacific Artists | Home / Creator Centre |
| 7 | `licensing` | Music Licensing Marketplace | Licensing & Business |
| 8 | `contact` | Contact & Support | Community & Members |
| 9 | `creator-marketplace` | Pacific Creator Marketplace | Music & Entertainment |
| 10 | `pam-design-showcase` | The Pacific AI Music Experience | Home |
| 11 | `pam-application-centre` | PAM Application Centre | Creator Centre |
| 12 | `artist-registration` | Artist Registration | Creator Centre |
| 13 | `artist-dashboard` | Artist Dashboard | Artist Dashboard |
| 14 | `music-submission` | Music Submission & Copyright | Creator Centre |
| 15 | `creator-submission` | Creator Submission System | Creator Centre |
| 16 | `creator-media-upload` | Creator Media Centre | Creator Centre |
| 17 | `creator-studio` | Creator Studio | Creator Centre |
| 18 | `music-marketplace` | Music & Media Marketplace | Music & Entertainment |
| 19 | `licensing-payments` | Licensing & Payments Centre | Licensing & Business |
| 20 | `pam-administration` | Administration & Intelligence Centre | Administration |
| 21 | `pam-audio-upload` | Creator Submission & Media Centre | Creator Centre |
| 22 | `pam-communications-audit-centre` | Communications, Support & Audit Centre | Administration |
| 23 | `pam-copyright-centre` | Copyright Protection Centre | Licensing & Business |
| 24 | `pam-ai-studio` | Private AI Studio | Creator Centre |
| 25 | `pam12-creator-studio` | Creator Studio | Creator Centre |
| 26 | `pam13-registration` | Artist Registration & Verification Centre | Creator Centre |
| 27 | `pam14-rights` | Creative Rights & Cultural Heritage Protection Centre | Licensing & Business |
| 28 | `pam15-licensing-centre` | Licensing & Payments Centre | Licensing & Business |
| 29 | `pam16` | Artist & Creator Dashboard | Artist Dashboard |
| 30 | `pam17` | Artist Onboarding & Rights Verification Centre | Creator Centre |
| 31 | `pam18` | Artist Catalogue & Music Discovery Centre | Music & Entertainment |
| 32 | `pam19-artist-profiles` | Artist Profile & Public Creator Pages | Music & Entertainment |
| 33 | `pam-leadership` | PAM Leadership & Support | Community & Members |
| 34 | `pam-creator-dashboard` | Creator Dashboard | Artist Dashboard |
| 35–40 | — | Creator notifications; revenue model; royalty calculator; statements; catalogue; licensing | Artist Dashboard (embedded panels; retain their current DOM structure) |
| 41 | `pam-creator-registration` | PAM Creator Registration | Creator Centre |
| 42 | `pam-creator-profile` | PAM Creator Profile | Artist Dashboard |
| 43 | `pam25` | Creator Rights & Copyright Protection Centre | Licensing & Business |
| 44 | `pam26` | Pacific Creator Discovery Hub | Music & Entertainment |
| 45 | `pam-copyright-disputes` | Copyright Dispute Resolution Centre | Licensing & Business |
| 46 | `pam-creative-lab` | PAM Creative Lab | Creator Centre |
| 47 | `pam-ai-music-standards` | AI Music Creation & Production Standards | Creator Centre |
| 48 | `pam-creator-help-centre` | Creator Help & Guidance Centre | Creator Centre |
| 49 | `pam-launch-readiness-centre` | Platform Quality & Launch Readiness | Administration |
| 50 | `pam28` | Pacific Music Charts | Music & Entertainment |
| 51 | `pam29` | Platform Quality & Launch Readiness | Administration |
| 52 | `pam30` | Final Security & Launch Readiness | Administration |
| 53 | `pam-ai-avatar-studio` | AI Avatar & Music Video Studio | Creator Centre |
| 54 | `pam-ai-creative-studio` | PAM AI Creative Studio | Creator Centre |
| 55 | `pam-member-auth` | Your PAM account | Community & Members |

## Dynamic and embedded destinations

These are generated by JavaScript or are embedded anchors, rather than standalone static `<section>` elements. Their IDs must be preserved and tested:

- `pam-community-suite` — dynamically inserted community suite in `app.js`.
- `pam-featured`, `pam-genres`, `pam-artists`, `pam-videos`, `pam-listener` — music/listener destinations.
- `pam-analytics`, `pam-earnings`, `pam-notifications`, `pam-catalogue`, `pam-licensing` — creator dashboard destinations.
- `pam-licence-types`, `pam-licence-request`, `pam-licence-protection`, `pam-licence-finance` — licensing destinations.
- `pam-admin-overview`, `pam-admin-controls`, `pam-admin-rights`, `pam-admin-finance`, `pam-admin-alathreem`, `pam-admin-readiness` — administration destinations.
- `pam-guided-application` — application workflow destination.
- `pam-founder-dashboard-link` — founder dashboard link; access must remain permission-controlled.

## Audit findings and controlled next steps

- The source contains multiple sections with overlapping names (notably Creator Studio, registration, licensing/payments, dashboards, and launch readiness). These are not automatically safe to delete or merge.
- Some navigation destinations are generated at runtime. Static source inspection alone cannot prove that they render or work in a browser.
- The current source has one main element, unique static section IDs, and no missing internal anchor targets in the audited HTML.
- The community destination is generated by `app.js`; its creation and anchor behaviour require runtime testing.
- The latest service directory is at `#pam-service-directory`.

### Next controlled implementation sequence

1. Compare overlapping sections field-by-field: forms, buttons, event handlers, permissions, database calls, and stored data.
2. Identify each feature's canonical home and map legacy links to it without breaking old URLs.
3. Group related sections into the seven target areas only after confirming that moving them will not break script timing or CSS selectors.
4. Consolidate duplicate presentation only where the underlying capability is genuinely the same; preserve unique tools and records.
5. Run regression tests for desktop/mobile navigation, direct anchors, member sign-in, founder permissions, creator submissions, rights workflows, and licensing.
6. Update this register after each verified change.

**Current status:** Inventory and target architecture documented. No existing feature sections have been deleted or physically moved as part of this audit.


## Registration workflow audit — 20 December 2026

### Findings from current `index.html` and `app.js`

Three registration-like interfaces were compared. No registration form was connected to a verified Supabase submission flow in the inspected code.

| Existing section | Purpose and fields | Current behaviour | Engineering status |
|---|---|---|---|
| `#artist-registration` | Detailed artist intake: legal and stage names, current country/region/city, verification-document type, citizenship/registration country, email, genre and biography | The form's submit control is disabled in the inspected markup. No matching handler was found in `app.js`. | Detailed intake design, but not an operational registration workflow. |
| `#pam13-registration` | Broad creator application for individuals, bands, choirs, churches, cultural creators and organisations; includes rights, permission, cultural and terms acknowledgements | Submit handler saves a demonstration record to browser `localStorage` under `pam13_demo_applications`. The status text explicitly says it is not sent to PAM and is not an official submission. | Most complete application prototype and clearest explicit local-demo boundary. |
| `#pam-creator-registration` | Short creator form: name, country, genre, email and ownership acknowledgement | Submit handler only displays an in-page preview. It does not create an account or transmit data. | Lightweight preview; not a real registration workflow. |

### Safety and data-handling conclusions

- Do not present any of these forms as a live PAM account-registration or secure application-submission service.
- The #pam13 form stores personal application details in browser-local storage. This is not a secure central application register and may be unavailable or cleared on the user's device.
- The detailed #artist-registration form asks for location and verification-document type, but its submit button is disabled. It correctly warns users not to enter identity numbers or upload identity documents on the preview page.
- No form should collect identity-document images or sensitive identity numbers until an approved secure verification process exists.
- No form should claim an application was received by PAM until a backend write and confirmation have been verified.

### Recommended consolidation decision

Use `#pam13-registration` as the leading **application-design prototype** because it supports multiple creator account types and includes explicit rights/permission/cultural acknowledgements. Do not yet delete or physically move either of the other sections: their fields may be useful in the eventual verified workflow, and existing links may depend on their IDs.

Before implementing a live workflow, inspect the Supabase project schema, RLS policies, authentication configuration, and existing creator/application tables. Then design one canonical application flow with:
1. account-type selection and minimum necessary contact details;
2. creator/organisation and group representative details where relevant;
3. original-work ownership and permission declarations;
4. cultural/community consent where applicable;
5. clear privacy notice and application status;
6. authenticated submission to a protected database table;
7. a secure admin review process and auditable decision history.

Until that backend review is complete, keep all three existing prototypes clearly labelled and avoid collecting real users' sensitive information. Preserve their IDs as compatibility anchors during the transition.


## Supabase creator-application foundation — 20 December 2026

### Project inspected

- Supabase project: **Pacific AI Music** (project ref sycgvjajtpbolhtvuinl), status ACTIVE_HEALTHY.
- Database engine: PostgreSQL 17.
- Existing public tables inspected: pam_profiles, pam_plans, pam_subscriptions, pam_marketplace_sales, pam_creator_payouts, and pam_founder_audit_log.
- Existing profile provisioning trigger creates a PAM profile when an Auth user is created.
- Existing founder activation and founder dashboard Edge Functions require a verified session and founder authorization. The dashboard is read-only and records access in the founder audit log.

### New secure application foundation

A database migration named pam_creator_application_secure_foundation was applied successfully.

It creates:

- public.pam_creator_applications — the authenticated creator's application record, including creator type, display name, country and optional location, contact email, genres, biography, creator links, rights declarations, optional cultural-permission confirmation, AI-tool disclosure, terms version and workflow status.
- private.pam_creator_application_reviews — a non-exposed review-history table for authorised server-side review operations.

Supported application types: individual artist, band, choir, church, cultural group, and organisation.

Supported application statuses: submitted, under review, needs information, approved, rejected, and withdrawn.

### Security controls verified

- RLS is enabled on both new tables.
- Anonymous users have no SELECT or INSERT access to the public application table.
- Authenticated users can read only their own applications.
- Authenticated users can submit only for their own Auth user ID.
- The insert policy requires the original-work and rights-permission declarations.
- AI-assisted applications must disclose at least one AI tool and affirm compliance; non-AI applications must not submit AI tool claims.
- Authenticated users cannot update or delete application records.
- Column-level INSERT grants prevent applicants from setting their own status, submission timestamp, creation timestamp, or terms-acceptance timestamp.
- The private review-history table has no grants for anon or authenticated users and RLS enabled.
- No identity-document images or sensitive ID numbers are collected by this foundation.

### Verification result

The database returned the new table definitions, expected RLS policies, and expected privileges. The privilege check confirmed:
- authenticated table-level INSERT: false;
- authenticated INSERT on permitted applicant fields: true;
- authenticated ability to set status: false;
- authenticated ability to set submitted_at: false;
- authenticated ability to set terms_accepted_at: false.

No live website form has been connected yet. No test application was inserted, so no false submission or approval has been recorded.

### Remaining security findings

Supabase security checks still report:
- Leaked-password protection is disabled in Auth; enable it in the Supabase Auth password/security settings.
- The founder audit log has RLS enabled with no direct policies, by design for server-only access.
- The private application-review table has RLS enabled with no direct policies, by design for server-only access.

Do not add public policies to either audit table just to silence the linter. The next implementation phase is to create a tightly authorised server-side application-review workflow, connect the chosen website form to authenticated submission, and then test real submissions using a dedicated test account.


### Runtime-style policy test

A transaction was executed under the PostgreSQL authenticated role with a test JWT subject matching an existing PAM profile. The application insert passed the RLS policy and received the database-default status submitted. The transaction was then rolled back, so no test application was retained. This verifies the authenticated insert path at the database-policy level; a browser-to-Supabase end-to-end test is still outstanding.
