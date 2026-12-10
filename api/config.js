const { verifySession } = require("./_security");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const requiresAuth = Boolean(process.env.IT_DASHBOARD_PASSCODE);
  const authenticated = verifySession(req);
  const blobConfigured = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

  return res.status(200).json({
    mode: "vercel-cloud",
    readOnly: true,
    requiresAuth,
    authenticated,
    blobConfigured,
    exists: blobConfigured,
    fileExists: blobConfigured,
    fileName: "IT Devices Information.xlsx"
  });
};
