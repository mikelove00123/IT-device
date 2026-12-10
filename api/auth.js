const {
  safeEqual,
  createSessionToken,
  setSessionCookie,
  clearSessionCookie,
  verifySession
} = require("./_security");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    return res.status(200).json({
      requiresAuth: Boolean(process.env.IT_DASHBOARD_PASSCODE),
      authenticated: verifySession(req)
    });
  }

  if (req.method === "DELETE") {
    clearSessionCookie(res);
    return res.status(200).json({ ok: true, authenticated: false });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const expected = process.env.IT_DASHBOARD_PASSCODE || "";
  if (!expected) {
    return res.status(200).json({ ok: true, authenticated: true });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const passcode = String((body && body.passcode) || "").trim();

  if (!safeEqual(passcode, expected)) {
    return res.status(401).json({ ok: false, error: "INVALID_PASSCODE" });
  }

  const token = createSessionToken();
  setSessionCookie(res, token);
  return res.status(200).json({ ok: true, authenticated: true });
};
