// IT Device Lifecycle Hub — LAN Multi-User + OneDrive/SharePoint Sync Server
// Zero external npm dependencies. Supports:
//   - GET  /api/config      -> returns current linked .xlsx path, exists flag, LAN URLs
//   - POST /api/config      -> saves linked .xlsx file path to config.json
//   - GET  /api/find-excel  -> auto-scans OneDrive / SharePoint synced folders for IT Devices Information.xlsx
//   - GET  /api/workbook    -> streams the live .xlsx binary to the browser on startup
//   - POST /api/workbook    -> creates automatic timestamped backup in ./backups/ and overwrites the live .xlsx

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { spawnSync } = require("child_process");

const PORT = Number(process.env.PORT) || 3000;
const APP_DIR = path.join(__dirname, "app");
const CONFIG_PATH = path.join(__dirname, "config.json");
const BACKUP_DIR = path.join(__dirname, "backups");
const PATCH_SCRIPT = path.join(__dirname, "patch_excel.py");
const AUDIT_CSV = path.join(__dirname, "audit_logs.csv");
const MAX_BACKUPS = 20;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

function readConfig() {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
    }
  } catch (e) {
    console.warn("Config read error:", e.message);
  }
  return { excelPath: "" };
}

function writeConfig(cfg) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2), "utf8");
}

function getLanUrls() {
  const urls = [`http://localhost:${PORT}/`];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        urls.push(`http://${net.address}:${PORT}/`);
      }
    }
  }
  return urls;
}

function scanForExcelFiles(maxDepth = 4) {
  const userHome = os.homedir();
  const roots = [];
  try {
    for (const entry of fs.readdirSync(userHome, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const lower = entry.name.toLowerCase();
      if (lower.includes("onedrive") || lower.includes("sharepoint") || lower.includes("datamars") || lower === "desktop" || lower === "documents") {
        roots.push(path.join(userHome, entry.name));
      }
    }
  } catch { /* ignore */ }
  // Also include current workspace
  if (!roots.includes(__dirname)) roots.unshift(__dirname);

  const found = [];
  const visited = new Set();

  function walk(dir, depth) {
    if (depth > maxDepth || found.length >= 25 || visited.has(dir)) return;
    visited.add(dir);
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (ent.name.startsWith(".") || ent.name === "node_modules" || ent.name === "backups") continue;
      const full = path.join(dir, ent.name);
      if (ent.isFile() && /\.xlsx$/i.test(ent.name) && !ent.name.startsWith("~$")) {
        try {
          const stat = fs.statSync(full);
          const priority = ent.name.toLowerCase().includes("it devices") ? 0 : 1;
          found.push({ path: full, name: ent.name, mtime: stat.mtime.toISOString(), size: stat.size, priority });
        } catch { /* ignore */ }
      } else if (ent.isDirectory() && depth < maxDepth) {
        walk(full, depth + 1);
      }
    }
  }

  roots.forEach((r) => walk(r, 0));
  found.sort((a, b) => a.priority - b.priority || b.mtime.localeCompare(a.mtime));
  return found;
}

function createBackup(targetPath) {
  if (!fs.existsSync(targetPath)) return null;
  if (!fs.existsSync(BACKUP_DIR)) fs.mkdirSync(BACKUP_DIR, { recursive: true });
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  const base = path.basename(targetPath, path.extname(targetPath));
  const backupFile = path.join(BACKUP_DIR, `${base}_backup_${stamp}.xlsx`);
  fs.copyFileSync(targetPath, backupFile);

  // Keep only latest MAX_BACKUPS files
  const all = fs.readdirSync(BACKUP_DIR)
    .filter((f) => f.endsWith(".xlsx"))
    .map((f) => ({ f, t: fs.statSync(path.join(BACKUP_DIR, f)).mtimeMs }))
    .sort((a, b) => b.t - a.t);
  all.slice(MAX_BACKUPS).forEach((item) => {
    try { fs.unlinkSync(path.join(BACKUP_DIR, item.f)); } catch { /* ignore */ }
  });
  return path.basename(backupFile);
}

function sendJson(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}

function readBody(req, limitBytes = 50 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > limitBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  // === API: GET /api/config ===
  if (urlPath === "/api/config" && req.method === "GET") {
    const cfg = readConfig();
    const exists = Boolean(cfg.excelPath && fs.existsSync(cfg.excelPath));
    let mtime = null;
    if (exists) {
      try { mtime = fs.statSync(cfg.excelPath).mtime.toISOString(); } catch { /* ignore */ }
    }
    return sendJson(res, 200, {
      excelPath: cfg.excelPath || "",
      exists,
      fileName: cfg.excelPath ? path.basename(cfg.excelPath) : "",
      lastModified: mtime,
      lanUrls: getLanUrls()
    });
  }

  // === API: POST /api/config ===
  if (urlPath === "/api/config" && req.method === "POST") {
    try {
      const raw = (await readBody(req)).toString("utf8");
      const body = JSON.parse(raw || "{}");
      const excelPath = String(body.excelPath || "").trim().replace(/^"(.*)"$/, "$1");
      if (excelPath && !fs.existsSync(excelPath)) {
        return sendJson(res, 400, { error: "ไม่พบไฟล์ตาม Path ที่ระบุ (File not found on disk)" });
      }
      writeConfig({ excelPath });
      return sendJson(res, 200, { ok: true, excelPath, fileName: excelPath ? path.basename(excelPath) : "" });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // === API: GET /api/find-excel ===
  if (urlPath === "/api/find-excel" && req.method === "GET") {
    const files = scanForExcelFiles(4);
    return sendJson(res, 200, { files });
  }

  // === API: GET /api/workbook ===
  if (urlPath === "/api/workbook" && req.method === "GET") {
    const cfg = readConfig();
    if (!cfg.excelPath || !fs.existsSync(cfg.excelPath)) {
      return sendJson(res, 404, { error: "NO_LINKED_FILE" });
    }
    try {
      const buf = fs.readFileSync(cfg.excelPath);
      res.writeHead(200, {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "X-Excel-Filename": encodeURIComponent(path.basename(cfg.excelPath)),
        "Cache-Control": "no-store"
      });
      return res.end(buf);
    } catch (err) {
      return sendJson(res, 500, { error: "Cannot read file (may be locked by Excel): " + err.message });
    }
  }

  // === API: POST /api/patch-row (Surgical in-place openpyxl update — preserves all 10 sheets, formulas & Power BI) ===
  if (urlPath === "/api/patch-row" && req.method === "POST") {
    const cfg = readConfig();
    if (!cfg.excelPath || !fs.existsSync(cfg.excelPath)) {
      return sendJson(res, 400, { error: "NO_LINKED_FILE" });
    }
    try {
      const body = JSON.parse((await readBody(req)).toString("utf8"));
      const backupName = createBackup(cfg.excelPath);
      const pyRes = spawnSync("python", [PATCH_SCRIPT], {
        input: JSON.stringify({
          excelPath: cfg.excelPath,
          action: body.action || "update",
          record: body.record
        }),
        encoding: "utf8",
        timeout: 25000
      });
      if (pyRes.status !== 0) {
        const errText = (pyRes.stderr || pyRes.stdout || "Patch failed").trim();
        const locked = /PermissionError|Errno 13|being used by another process/i.test(errText);
        console.error("[PATCH FAIL]", errText);
        return sendJson(res, locked ? 423 : 500, {
          error: locked
            ? "ไฟล์กำลังเปิดค้างอยู่ใน Microsoft Excel หรือถูก OneDrive ล็อกไว้ กรุณาปิดไฟล์ Excel ก่อนแล้วกดบันทึกอีกครั้ง"
            : errText
        });
      }
      const out = JSON.parse((pyRes.stdout || "{}").trim());
      console.log(`[PATCH OK] ${out.sheet}!Row ${out.row} | User="${out.verifiedUser}" | Status="${out.verifiedStatus}"`);

      // Also drop a tiny JSON event into _WebApp_Queue/ for FREE Standard Power Automate (works even during Excel Co-Authoring!)
      try {
        const queueDir = path.join(path.dirname(cfg.excelPath), "_WebApp_Queue");
        if (!fs.existsSync(queueDir)) fs.mkdirSync(queueDir, { recursive: true });
        const qFile = path.join(queueDir, `update_${Date.now()}_${String(body.record?.name || "device").replace(/[^a-zA-Z0-9_-]/g, "")}.json`);
        fs.writeFileSync(qFile, JSON.stringify({
          action: body.action || "update",
          sheet: body.record?.sheet || "Computer",
          name: body.record?.name || "",
          assetNo: body.record?.assetNo || "",
          serial: body.record?.serial || "",
          user: body.record?.user || "",
          apu: body.record?.apu || "",
          department: body.record?.department || "",
          section: body.record?.section || "",
          location: body.record?.location || "",
          startDate: body.record?.startDate || "",
          endDate: body.record?.endDate || "",
          status: body.record?.status || "Active",
          remark: body.record?.remark || "",
          note: body.record?.note || "",
          updatedBy: body.log?.updatedBy || "",
          timestamp: body.log?.timestamp || new Date().toISOString()
        }, null, 2), "utf8");
      } catch (qe) {
        console.warn("[QUEUE WARN]", qe.message);
      }

      // Append to audit_logs.csv
      if (body.log) {
        const l = body.log;
        const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
        if (!fs.existsSync(AUDIT_CSV)) {
          fs.writeFileSync(AUDIT_CSV, "\uFEFFTimestamp,UpdatedBy,AssetNo,DeviceName,ActionType,StatusChange,UserChange,DeptMove,Remarks\r\n", "utf8");
        }
        const line = [l.timestamp, l.updatedBy, l.assetNo, l.deviceName, l.actionType, l.statusChange, l.userChange, l.deptMove, l.remarks].map(esc).join(",") + "\r\n";
        fs.appendFileSync(AUDIT_CSV, line, "utf8");
      }

      return sendJson(res, 200, {
        ...out,
        fileName: path.basename(cfg.excelPath),
        backupName
      });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  // === API: POST /api/workbook ===
  if (urlPath === "/api/workbook" && req.method === "POST") {
    const cfg = readConfig();
    if (!cfg.excelPath) {
      return sendJson(res, 400, { error: "NO_LINKED_FILE" });
    }
    try {
      const buf = await readBody(req);
      if (!buf || buf.length < 100) {
        return sendJson(res, 400, { error: "Invalid workbook binary" });
      }
      const backupName = createBackup(cfg.excelPath);
      fs.writeFileSync(cfg.excelPath, buf);
      return sendJson(res, 200, {
        ok: true,
        savedTo: cfg.excelPath,
        fileName: path.basename(cfg.excelPath),
        backupName,
        savedAt: new Date().toISOString()
      });
    } catch (err) {
      const locked = err.code === "EBUSY" || err.code === "EPERM";
      return sendJson(res, locked ? 423 : 500, {
        error: locked
          ? "ไฟล์กำลังเปิดค้างอยู่ในโปรแกรม Microsoft Excel กรุณาปิดไฟล์ Excel ก่อนแล้วกดบันทึกอีกครั้ง"
          : err.message
      });
    }
  }

  // === STATIC FILES ===
  let filePath = path.join(APP_DIR, urlPath === "/" ? "index.html" : urlPath);
  if (!filePath.startsWith(APP_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not Found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  const cfg = readConfig();
  console.log("\n==============================================================");
  console.log("  IT Device Lifecycle Hub — LAN & OneDrive Live Sync Server");
  console.log("==============================================================");
  getLanUrls().forEach((u) => console.log(`  URL : ${u}`));
  console.log(`  File: ${cfg.excelPath || "(Not linked yet — open web UI to link OneDrive .xlsx)"}`);
  console.log("==============================================================\n");
});
