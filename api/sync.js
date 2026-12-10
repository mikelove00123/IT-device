const { safeEqual, putEncryptedBlob, readRawBody } = require("./_security");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const expectedSecret = process.env.IT_SYNC_SECRET || "";
  if (!expectedSecret) {
    return res.status(503).json({ error: "SYNC_SECRET_NOT_CONFIGURED" });
  }

  const authHeader = (req.headers && req.headers.authorization) || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!safeEqual(token, expectedSecret)) {
    return res.status(401).json({ error: "INVALID_SYNC_SECRET" });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
    return res.status(503).json({ error: "BLOB_NOT_CONFIGURED" });
  }

  try {
    const rawBuffer = await readRawBody(req);
    if (!rawBuffer || rawBuffer.length < 100) {
      return res.status(400).json({ error: "EMPTY_WORKBOOK" });
    }
    // Verify ZIP/XLSX magic bytes ("PK")
    if (rawBuffer[0] !== 0x50 || rawBuffer[1] !== 0x4b) {
      return res.status(400).json({ error: "INVALID_XLSX_FILE" });
    }

    const uploaded = await putEncryptedBlob(rawBuffer);
    return res.status(200).json({
      ok: true,
      bytes: rawBuffer.length,
      pathname: uploaded.pathname,
      syncedAt: new Date().toISOString()
    });
  } catch (err) {
    console.error("[api/sync] Error:", err);
    return res.status(500).json({ error: "SYNC_FAILED", message: err.message });
  }
};

// Disable default bodyParser so Vercel passes the raw binary .xlsx stream cleanly
module.exports.config = {
  api: {
    bodyParser: false
  }
};
