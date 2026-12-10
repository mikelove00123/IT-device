const { verifySession, getDecryptedBlob } = require("./_security");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!verifySession(req)) {
    return res.status(401).json({ error: "UNAUTHORIZED" });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
    return res.status(404).json({ error: "BLOB_NOT_CONFIGURED" });
  }

  try {
    const result = await getDecryptedBlob();
    if (!result || !result.buffer) {
      return res.status(404).json({ error: "NO_SYNCED_FILE" });
    }
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'inline; filename="IT Devices Information.xlsx"');
    if (result.uploadedAt) {
      res.setHeader("X-Synced-At", String(result.uploadedAt));
    }
    return res.status(200).send(result.buffer);
  } catch (err) {
    console.error("[api/workbook] Error:", err);
    return res.status(500).json({ error: "BLOB_READ_FAILED", message: err.message });
  }
};
