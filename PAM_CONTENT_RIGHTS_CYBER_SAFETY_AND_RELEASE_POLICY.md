# Pacific AI Music — Content Rights, Cyber Safety & Release Approval Policy

**Status:** Policy and engineering specification for review.  
**Applies to:** Music, audio, video, images, thumbnails, karaoke assets, AI-generated or AI-assisted works, articles, posters, documents, livestreams, and other creator uploads.

## 1. Core rule: owner control comes first

PAM must not make a creator's work freely shareable or downloadable by default.

- The verified rights owner or authorised representative controls whether a work may be previewed, streamed, shared, downloaded, licensed, or publicly released.
- Uploading a work to PAM does not transfer ownership to PAM.
- No public release, monetised access, external distribution, or promotional use without the rights owner's recorded approval for that specific use.
- The owner must be able to choose permitted access, price, territory, duration, and licence scope where supported.
- A user must see the price and access conditions before paying.
- No payment means no paid download or paid access. Free access is allowed only when the owner has expressly selected and approved a free option.
- Sharing must respect the owner's settings. A share link must never silently grant download rights.

## 2. Access and release states

Every work must have a server-controlled state:

1. **Private draft** — visible only to its owner and authorised reviewers.
2. **Submitted for review** — not publicly available.
3. **Rights review** — evidence and permissions are checked.
4. **Owner approval required** — no release until the owner approves the exact release details.
5. **Scheduled** — approved for a stated release date/time.
6. **Published** — only the approved access methods are enabled.
7. **Suspended / disputed** — access and sales can be paused while a claim is investigated.
8. **Withdrawn / archived** — removed from public discovery; records retained where legally and operationally required.

Approval must be recorded against the exact work version and release settings. Material changes to the file, price, licence, territory, access duration, or distribution destination require renewed approval.

## 3. Download, sharing and payment controls

- Default download permission: **off**.
- Default external sharing permission: **off**.
- Default public release permission: **off**.
- Streaming/preview, download, embed, and share are separate permissions.
- A paid download is enabled only after successful payment confirmation from a trusted payment provider and a valid owner-approved licence.
- A failed, pending, reversed, refunded, or disputed payment must not create or retain a valid download entitlement.
- Entitlements must be checked by the server on every protected request; hiding a button in the browser is not security.
- Use short-lived, signed download URLs; never expose permanent public storage URLs for protected originals.
- Apply rate limits, access logs, abuse detection, and revocation for compromised links.
- Where appropriate, provide preview-quality media, streaming delivery, and visible or forensic watermarking. Watermarks are deterrents and evidence aids, not guarantees against copying.
- A buyer receives only the rights stated in the receipt/licence. Buying a download does not transfer copyright or ownership.
- No unlimited redistribution, resale, re-upload, public performance, commercial use, or derivative use unless the licence expressly grants it.

## 4. Owner approval record

Before release, PAM must store an auditable approval record containing:

- Work ID and exact version/file checksum.
- Verified owner or authorised representative account.
- The owner's explicit approval action and timestamp.
- Approved title, artwork, description and credits.
- Access type, price, currency, download/share/stream permissions.
- Licence terms, territory, duration, permitted platforms and commercial-use scope.
- AI-use disclosure and any third-party material declarations.
- Reviewer identity, review outcome, and any conditions.
- Release date/time and any later changes or withdrawal.

A checkbox alone is not sufficient for high-risk rights decisions. Approval must be authenticated, attributable, and retained in an audit trail.

## 5. Cyber safety and account protection

PAM must implement, test and maintain:

- Secure authentication, email verification, session expiry and account recovery.
- Role-based permissions and least-privilege access for members, creators, reviewers, finance staff and founders.
- Multi-factor authentication for privileged accounts where supported.
- Server-side authorisation and database row-level security; never trust browser-only role checks.
- Secure file validation, size/type limits, malware scanning where available, private storage and safe file delivery.
- Rate limiting, bot/abuse controls, login protection and suspicious-activity alerts.
- Protection against common web risks including injection, cross-site scripting, cross-site request forgery, broken access control, insecure direct object references and exposed secrets.
- Encrypted transport, secure secret management, backups, recovery testing and security incident procedures.
- Immutable audit records for rights approvals, licence changes, financial actions, moderation decisions and privileged access.
- Privacy-by-design: collect only necessary personal information, restrict staff access, define retention periods and provide appropriate account/data request processes.

No platform can guarantee that a person will never screen-record, photograph a screen, or re-record audio. PAM must use layered controls, clear licences, monitoring and a practical complaint/remedy process rather than promise impossible copy prevention.

## 6. Rights, complaints and takedown process

PAM's rights process follows: **Receive → Verify → Protect → Investigate → Decide → Resolve**.

- Provide a clear copyright/ownership complaint route.
- Record the claimant's identity and basis of authority securely and proportionately.
- Temporarily restrict disputed content where justified to prevent ongoing harm.
- Notify the uploader where legally appropriate and allow a response.
- Review evidence, licences, permissions and counter-evidence fairly.
- Record the decision, reasons, action taken and appeal route.
- Restore content only after the dispute is resolved and the release remains authorised.
- Escalate serious threats, fraud, impersonation, exploitation or unlawful material under applicable law and safety procedures.

## 7. AI, cultural and third-party material

- Creators must disclose material AI assistance and identify tools where requested.
- AI generation does not remove the need to respect copyright, privacy, publicity/personality rights, consent, cultural authority and platform rules.
- No unauthorised voice cloning, impersonation, face/likeness use, cover, remix, sample, artwork, video, article or other third-party material.
- Cultural, community, church, event, deceased-artist and estate material may require additional written authority and verification.
- A deceased artist's work may be administered only by a verified estate representative or other legally authorised person; an unrelated uploader does not become entitled to royalties.

## 8. Applicable law and legal review

PAM must operate in accordance with applicable Papua New Guinea law and the laws that apply in each territory where it operates or distributes content. The compliance register must be reviewed by qualified PNG legal counsel before public commercial launch and updated as laws change. It should cover, as applicable:

- Copyright and related rights.
- Cybercrime, unauthorised access, fraud and electronic evidence.
- Privacy and personal information.
- Defamation, harassment, threats and harmful content.
- Child protection and safeguarding.
- Consumer protection, online transactions, advertising and electronic communications.
- Tax, company, payment services, financial records and sanctions obligations.
- Contract, licensing, estate and cultural/community permissions.

This document is an operational policy and engineering specification, not legal advice and not a claim that PAM has completed legal compliance certification.

## 9. Enforcement and consequences

Depending on severity and due process, PAM may remove or restrict content, disable sharing/downloads, suspend release or monetisation, revoke access links, require additional verification, suspend accounts, withhold disputed proceeds pending resolution where legally permitted, and refer suspected unlawful conduct to appropriate authorities.

Enforcement must be consistent, documented, proportionate and subject to an appeal/review route. Staff must not use these powers for personal retaliation or unauthorised access.

## 10. Engineering acceptance gates

The policy is not considered technically enforced until tests demonstrate that:

- Unapproved and draft works cannot be accessed publicly.
- A non-owner cannot change release, price, licence or download settings.
- A share link cannot bypass payment or owner permissions.
- A download is denied without a valid paid entitlement or an owner-approved free-download setting.
- Expired, refunded, revoked and disputed entitlements stop working.
- Changing the file or licence invalidates prior approval where required.
- All privileged changes and owner approvals are auditable.
- Storage objects and database rows cannot be accessed by guessing IDs or manipulating browser requests.
- Mobile and desktop flows clearly show access terms before payment.
- Rights complaints can pause access and be tracked through resolution.

**Release rule:** Until these controls pass end-to-end testing, PAM must label the relevant controls as planned or in testing and must not claim that unauthorised copying is technically impossible.
