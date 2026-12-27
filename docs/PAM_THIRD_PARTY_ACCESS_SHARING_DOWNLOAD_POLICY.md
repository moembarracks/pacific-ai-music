# PAM Third-Party Access, Sharing, Download and Copyright Protection Policy

**Status:** Engineering policy draft — for founder review and legal review before public adoption.  
**Applies to:** Creators, listeners, buyers, business licensees, sponsors, partners, administrators and other third-party users of Pacific AI Music (PAM).

## 1. Purpose

PAM must protect creators' ownership, audience access rights, third-party rights, partner materials and the platform's ability to operate safely. This policy establishes separate permissions for streaming, downloading, sharing, embedding and commercial use. A payment or permission for one action does not automatically grant another.

## 2. Ownership and PAM's limited authority

1. The creator or verified rights owner retains ownership of their work.
2. PAM receives only the limited platform, hosting, promotion and licensing permissions expressly granted in the applicable creator agreement.
3. PAM must not sell, sublicense, distribute or commercially exploit a work outside the rights and scope granted by its owner.
4. A person who uploads material must have the necessary rights and permissions for the music, recording, artwork, video, samples, performances, contributors and any protected cultural material included.
5. Where ownership or permission is unclear, PAM may hold the submission from publication while it verifies the claim.

## 3. Separate access permissions

Each work must have separately recorded permissions, subject to the creator agreement and applicable law:

- **Stream:** permission to play the work through PAM.
- **Download:** permission to save a copy, if the creator has enabled downloads.
- **External share:** permission to share a PAM access link outside PAM.
- **Embed:** permission to display the work through an approved embedded player.
- **Free access:** permission for the specified audience to access without payment.
- **Business licence:** a separate written commercial licence defining permitted use.

Default setting for protected content is **deny** until the relevant permission and access conditions are confirmed. A stream entitlement does not grant download, sharing, embedding, public performance or commercial-use rights.

## 4. Third-party user obligations

Audience members, purchasers, licensees and partners must:

1. Use content only for the purpose and period permitted by their access entitlement or licence.
2. Keep paid or restricted access credentials and links secure and not transfer them to unauthorised people.
3. Not rip, scrape, copy, re-upload, redistribute, sell, publicly perform or commercially exploit content unless the rights owner has authorised that use.
4. Not bypass access controls, payment checks, rate limits, signed-link expiry or other reasonable security measures.
5. Respect applicable legal exceptions and user rights; this policy does not remove rights that the law provides.

## 5. Server-side access decision

Before serving protected media, PAM's trusted server-side service must verify all applicable conditions:

1. The work exists and is approved for publication.
2. The requested action is enabled by the current rights-owner permission.
3. The user's account or permitted guest session is eligible and not restricted from that action.
4. A valid entitlement or licence exists for the exact work and requested action.
5. The entitlement is within its start/end dates and has not expired, been refunded, disputed, revoked or otherwise invalidated.
6. Any required payment has been confirmed by a trusted payment-provider verification or server-side reconciliation—not by a browser flag, screenshot or client-supplied claim.
7. No active rights, legal, safety or moderation hold prevents access.

If any required check fails, deny the request by default and record a proportionate reason. Never rely on localStorage or frontend-only checks as proof of payment or permission.

## 6. Secure media delivery

- Protected media must be stored in private storage locations.
- Do not expose permanent public object URLs for protected works.
- After successful checks, issue short-lived, scoped signed URLs or playback tokens where supported.
- Tokens must be limited to the relevant work and action, expire, and be revocable where technically possible.
- Streaming access must not expose a download entitlement.
- Download delivery must be a distinct authorised action and must be logged.
- Watermarking may be used where appropriate, but must not be represented as preventing all copying.
- Streaming protections and DRM are deterrents, not guarantees against screen recording or external capture.

## 7. Sharing and embedding

1. A PAM share link is an access route, not a transfer of ownership or a new licence.
2. Share links must be unguessable, scoped to the permitted work and action, time-limited where appropriate, and revocable.
3. A share link must still pass the server-side rights and entitlement checks when opened.
4. A native device share sheet does not itself grant permission to redistribute the underlying media.
5. Embedding requires a separate creator opt-in and must respect any domain, territory, access and expiry restrictions.
6. Sharing or embedding must never reveal the private storage URL or bypass payment/access checks.

## 8. Commercial and partner use

Ordinary listening, viewing, subscription or download access does not grant commercial-use rights. Business use requires a written licence specifying, as relevant:

- licensee and authorised users;
- work and permitted media/format;
- purpose and permitted channels/platforms;
- territory and duration;
- fee, payment schedule and any royalty;
- attribution and reporting requirements;
- restrictions, renewal, termination and dispute process.

Sponsor, NGO, church, broadcaster and campaign materials must also have documented rights clearance and approval. PAM must not use partner logos, footage, music, photographs or campaign assets outside the agreed scope.

## 9. Suspicious activity and temporary restrictions

PAM should use proportionate, action-specific safeguards against credible signs of misuse, such as repeated denied requests, abnormal download volume, link scraping, credential sharing patterns or rapid access from inconsistent sessions.

**Recommended control:** Where credible automated signals or verified reports indicate a material risk, PAM may temporarily pause the affected account's download and/or sharing capability while a human reviewer investigates. This is a protective temporary measure, not a finding of guilt.

- Keep ordinary account access and unaffected features available where safe.
- Do not permanently ban a person solely because of an automated risk score or an unverified complaint.
- Notify the affected user when safe and legally appropriate, explain the restriction in understandable terms, and provide a way to appeal.
- A trained reviewer must assess the evidence promptly, record the decision and restore privileges when the concern is not substantiated.
- Serious, credible threats may justify a temporary broader account restriction where necessary to protect users, rights holders or the platform.
- Permanent termination requires documented grounds, proportionate review and an appeal route, except where law or an urgent safety requirement prevents notice.

## 10. Copyright complaints and disputes

PAM will follow the principles: **Receive, Verify, Protect, Investigate, Decide, Resolve.**

1. Receive a complaint with the work identifier, claimant details, claimed rights and supporting information.
2. Verify that the complaint is sufficiently specific and credible.
3. Apply proportionate temporary restrictions where necessary to prevent ongoing harm.
4. Notify the uploader/creator and allow a response, subject to legal requirements and safety considerations.
5. Review ownership evidence, licences, permissions and counter-evidence.
6. Make and record a reasoned decision; restore access if the complaint is not substantiated.
7. Provide an appeal or dispute-resolution route.
8. Preserve relevant records for the period required by law and PAM's retention policy.

An allegation alone is not proof of infringement. PAM may comply with valid legal notices and court orders.

## 11. Audit records and privacy

PAM should record approved and denied access decisions, including the work, action, entitlement reference, timestamp, decision and reason. Security signals such as IP address or device/session indicators may be collected only where necessary, disclosed in the privacy notice, access-controlled and retained for a defined period.

- Use append-only or tamper-evident rights and access event records where feasible.
- Restrict detailed logs to authorised security, rights and finance personnel according to role.
- Do not monitor users' personal devices or private communications.
- Provide creators with appropriate work-level access and earnings information without exposing other users' private data.
- Maintain correction, complaint, appeal, retention and deletion processes consistent with applicable law.

## 12. Royalty and payment separation

Access fees, upload fees, business licence fees and royalties must be accounted for as distinct transaction types. For revenue covered by PAM's approved standard creator model, the current planning split is 85% to the creator/approved rights-owner pool and 15% PAM commission, subject to the applicable agreement, refunds, taxes and properly disclosed adjustments. No new deduction may be introduced without approval and clear disclosure.

Creator statements should show revenue source, work, gross amount, PAM commission, creator/rights-owner share, permitted adjustments, currency, payout status and payment reference. PAM must not treat an upload fee as a royalty or silently deduct it from creator earnings.

## 13. Administration and accountability

- Apply least-privilege access to rights, finance, user and security records.
- Require stronger authentication for privileged accounts where supported.
- Log administrative changes to permissions, entitlements, restrictions and payout records.
- Separate content review, rights decisions and payment approval duties where practical.
- Provide a documented process for staff access, incident escalation and audit.
- Test policies against creator, listener, guest, refunded buyer, suspended user and business-licensee scenarios before launch.

## 14. Technical implementation notes

PAM's database currently has foundational content entities including `pam_content_works`, `pam_content_assets`, `pam_content_entitlements`, `pam_content_access_logs`, `pam_content_rights_events` and `pam_release_approvals`. These are a starting point, not proof that all enforcement is already implemented.

The engineering team must inspect the live schema and existing functions before changing it. Map the permission and entitlement checks to the actual columns and server-side functions. Do not create duplicate tables or assume a column exists based only on this policy.

### Required implementation sequence

1. Inspect schema, RLS policies, grants, storage buckets, triggers and Edge Functions.
2. Confirm each action's permission and entitlement model.
3. Implement a single server-side authorisation decision for stream, download, share, embed and business licence.
4. Keep protected assets private and issue scoped short-lived access tokens only after authorisation.
5. Verify payment server-side and reconcile provider webhooks idempotently.
6. Add action-specific temporary restriction state, reviewer workflow, user notice and appeal.
7. Add append-only access/rights audit events and privacy-aware retention.
8. Test all allow/deny, expiry, refund, dispute, revocation, suspension and appeal cases.
9. Run Supabase security checks and independent review before production release.

## 15. Launch acceptance tests

PAM must demonstrate that:

- A paid stream-only user can stream but cannot download.
- A download is blocked unless both creator permission and a valid download entitlement exist.
- A refunded, disputed, expired or revoked entitlement cannot authorise access.
- A share link cannot bypass the underlying work's permissions or entitlement.
- An embed cannot work unless the creator enabled it and all access rules pass.
- A business licence cannot be inferred from an ordinary subscription or purchase.
- A restricted user cannot perform the restricted action, while unaffected features remain available where safe.
- A temporary restriction can be reviewed, appealed, lifted and audited.
- A rights complaint can be received, investigated, decided and appealed with a traceable record.
- Protected storage URLs are not publicly exposed.
- Failed and successful access decisions are logged without unnecessary personal data.

## 16. Approval and legal review

This draft is an engineering and governance baseline, not a substitute for legal advice. Before publication, PAM must obtain founder approval and appropriate Papua New Guinea and relevant international legal review, including privacy, copyright, consumer, payment, tax and cross-border requirements. Any final user-facing terms must be consistent with the creator agreement, privacy notice, payment terms and applicable law.
