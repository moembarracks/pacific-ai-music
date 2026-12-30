# PAM protected media frontend repair

**Status:** Controlled repair branch; not deployed to GitHub Pages or Vercel.

The creator workspace now:
- displays preview controls only for ready assets on the current work version;
- requests a short-lived protected link from the authenticated `pam-content-rights` Edge Function;
- renders audio, video, image and PDF previews without exposing permanent public storage URLs;
- requests a fresh short-lived link once if a media element reports an error after its access link expires;
- never calls Supabase `getPublicUrl`.

The matching backend hardening is held in the private PAM source repair branch. The public frontend change must not be merged or deployed independently of the matching backend version.

The browser UI is a creator-owned preview workflow. A complete public catalogue/buyer playback experience is still separate work and must be connected only after entitlement, payment verification, playback refresh and staging integration tests pass.
