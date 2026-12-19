# PAM Image Restoration, Design & Print Studio

**Status:** Approved product direction; implementation not yet connected to an image-processing provider.  
**Owner:** Pacific AI Music  
**Product rule:** A visitor must have a PAM account and be signed in before uploading, restoring, generating, saving or exporting work in this studio.

## 1. Purpose

Give PAM members a simple workspace to restore old photographs, improve faded or damaged images, prepare scanned articles and posters, create graphics and avatars, and export finished work for printing or social platforms.

The experience should be understandable to first-time users, work well on Android phones, and make the difference between an original upload, an AI-restored result and a newly generated design clear.

## 2. Member access

- Require a verified signed-in PAM account before any upload or processing begins.
- Guests may see a public explanation and sample previews but cannot upload, process, save or export through the studio.
- Account creation must never grant founder or administrator permissions.
- Initial launch can have a small free allowance or controlled beta quota; any paid credit/plan model requires separate founder approval and transparent pricing.
- Enforce authorization and usage limits on the server for every job and stored asset. Hiding the interface in the browser is not security.
- Keep each member's source files, results and job history private to that member, with staff access restricted and audited.

## 3. Main creative tools

### A. Old Photo Restoration
- Repair scratches, dust, creases, fading, noise and low contrast.
- Improve sharpness and face detail without inventing identity features.
- Optional colourisation of black-and-white photographs.
- Preserve the original upload and allow side-by-side comparison and undo.
- Label colourised or reconstructed details as AI-assisted; do not present guessed colours as historical fact.

### B. Image & Poster Enhancement
- Improve faded, blurry or low-resolution posters and artwork.
- Correct brightness, contrast, colour balance, crop, perspective and background.
- Upscale for larger print where technically supported.
- Preserve logos, names, dates, contact details and other important text. OCR/text reconstruction must be checked by the member before export.

### C. Article & Document Image Preparation
- Accept supported image scans and, in a later phase, PDF pages.
- Deskew, remove shadows, clean paper backgrounds, improve legibility and export clear page images or a print-ready PDF.
- Preserve the source text and layout as closely as possible. Do not silently rewrite historical or official content.
- Provide OCR text only as an editable suggestion that the member must review.

### D. Graphics & Poster Designer
- Create event posters, music covers, promotional graphics, social cards, banners, flyers and simple infographics.
- Add editable text, shapes, borders, logos and decorative graphics.
- Provide reusable templates and safe margins/bleed guides where relevant.
- Require the member to confirm rights to uploaded logos, photos, music artwork and other assets.

### E. Avatar & Creative Portraits
- Create illustrated, stylised or professional avatar options from a member's own photo or an image they are authorised to use.
- Offer clear styles and preview before export.
- Do not impersonate another person or clone a real person's likeness without their permission.
- Keep voice cloning and talking-avatar video as separate features with additional explicit consent and provider controls.

## 4. Output and sharing

- Download finished work as PNG and JPEG; add print-ready PDF output for documents and multi-page work.
- Offer common social formats: square (1:1), portrait (4:5), story/reel (9:16), landscape (16:9), and custom dimensions.
- Offer print presets such as A4 and A3, with pixel dimensions and effective print resolution shown. A 300-DPI label is valid only when the output pixel dimensions support it at the selected physical size.
- Include a Print button that opens the device/browser print dialog. Actual printing depends on the member's connected printer and device.
- Offer native share-sheet sharing where supported and a download fallback. Do not promise automatic posting to social networks; direct publishing requires separate platform integrations and user permission.
- Keep an untouched original download available.

## 5. Rights, privacy and safety

- Require the member to confirm that they own or are authorised to edit each upload.
- Obtain appropriate consent before editing identifiable people, especially children or sensitive images.
- Do not facilitate forgery, deceptive alteration of official records, identity documents, evidence, signatures or news articles.
- For historical images, preserve provenance and mark generated/restored areas where material reconstruction has occurred.
- Use private storage paths, signed short-lived access, file type/size validation, malware scanning where available, quotas, rate limits and job audit records.
- Never expose provider API keys in public website code. Process through a secure server-side service.
- Define retention, deletion and backup rules before public launch. Members must be able to delete their uploads and generated files subject to clearly stated legal/audit exceptions.

## 6. Technical delivery phases

1. **Experience design:** responsive member-only workspace, upload guidance, before/after preview, tool selection, export choices and honest status labels.
2. **Secure asset foundation:** authenticated upload, private storage, ownership policies, file validation, quotas, job records and deletion controls.
3. **Restoration provider:** benchmark cost, quality, privacy, commercial rights and PNG/mobile performance before selecting a provider. Keep credentials server-side.
4. **Graphics and avatar generation:** connect generation tools with explicit member prompts, rights/consent checks and editable layout controls.
5. **Print/export engine:** reliable high-resolution PNG/JPEG/PDF, physical page sizing, print dialog and device share sheet.
6. **Controlled beta:** founder-only testing, then invited creators, then wider member release after privacy, security, cost and quality gates pass.

## 7. Acceptance criteria

- No unauthenticated user can upload, process, read, save or export member content.
- A member can compare original and processed versions and retain the original.
- The interface clearly identifies AI-restored or generated content.
- Output dimensions and print resolution are truthful and verified.
- Print opens the device print flow; sharing has a download fallback.
- A member cannot access another member's files by changing a URL or request identifier.
- Provider failures, costs, usage and retries are visible and controlled.
- Mobile browser testing is completed before public release.
- No feature is described as live until its complete end-to-end path is tested.

## 8. Explicit non-goals

- No automatic social-network publishing without separate platform authorization.
- No guaranteed recovery of detail that is absent from a damaged or blurry original.
- No claim that every image can become true 300-DPI print quality regardless of source resolution.
- No editing or falsification of official documents, evidence or identity records.
- No public uploads or shared galleries by default.
