/**
 * Pacific AI Music — AI Production Provider Status
 *
 * Serverless endpoint for Vercel.
 * Reports whether server-side credentials are present without returning
 * credential values, making provider requests, or spending credits.
 *
 * Required environment variables (server-side only):
 *   HEYGEN_API_KEY
 *   DID_API_KEY
 */

module.exports = function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  const heygenConfigured = Boolean(process.env.HEYGEN_API_KEY);
  const didConfigured = Boolean(process.env.DID_API_KEY);

  return res.status(200).json({
    ok: true,
    service: "Pacific AI Music AI Production Infrastructure",
    mode: "provider-readiness-only",
    productionEnabled: false,
    spendingEnabled: false,
    providers: {
      primary: {
        id: "heygen",
        configured: heygenConfigured,
        credentialStatus: heygenConfigured ? "present-not-validated" : "not-configured"
      },
      backup: {
        id: "d-id",
        configured: didConfigured,
        credentialStatus: didConfigured ? "present-not-validated" : "not-configured"
      }
    },
    notice: "No provider API calls are made. No credentials or secret values are returned. Production remains disabled until provider terms, commercial rights, authentication, creator consent, and cost controls are reviewed."
  });
};
