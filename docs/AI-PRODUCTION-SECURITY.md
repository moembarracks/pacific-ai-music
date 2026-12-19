# Pacific AI Music — AI Production Security Plan

## Current engineering stage

PAM now has a Vercel serverless readiness endpoint at:

- `GET /api/production/status`

The endpoint reports whether server-side provider credentials are present. It does not call HeyGen or D-ID, validate credentials, create videos, upload creator media, or spend credits.

## Provider order

- Primary candidate: HeyGen
- Backup candidate: D-ID

Provider selection is an engineering shortlist, not a commercial approval or an active integration.

## Server-side secrets

If and when the founder authorises a provider integration, credentials must be added only through the Vercel project's server-side Environment Variables:

- `HEYGEN_API_KEY`
- `DID_API_KEY`

Never place provider keys in `index.html`, `app.js`, browser storage, public GitHub files, client-side environment variables, screenshots, or creator-visible API responses.

The status endpoint returns only a boolean configuration state and a non-sensitive status label. It never returns secret values.

## Activation gates — all required

1. Review the provider's current terms, commercial-use rights, privacy terms, data retention, and permitted use of creator likeness, voice, audio, and video.
2. Obtain founder approval of provider and any pricing/credit purchase.
3. Establish authenticated creator accounts and explicit consent for each submitted face, voice, script, and audio asset.
4. Implement server-side authentication and authorisation before accepting generation requests.
5. Validate file type, size, ownership/permission declaration, and request limits.
6. Add per-user quotas, estimated-cost display, spending ceilings, and an emergency disable switch.
7. Keep provider credentials and all provider requests on the server.
8. Store generated media only in an approved private storage service with access controls and retention rules.
9. Test with authorised, non-sensitive sample content before enabling production.
10. Enable public production only after the founder explicitly approves the completed test and costs.

## Current limitations

- No HeyGen or D-ID API request is implemented.
- No API credential is configured or validated by this code.
- No video generation, lip-sync rendering, file upload, or cloud storage is enabled by this endpoint.
- Production and spending are explicitly reported as disabled.

## Operational check

After deployment, visit `/api/production/status` on the PAM Vercel domain. A successful response confirms that the readiness endpoint is running; it does not mean a provider is connected.
