/**
 * IT Asset Hub — OneDrive to Vercel Cloud Auto-Sync (100% Read-Only on local Excel)
 *
 * Usage:
 *   node sync_to_vercel.js --once    (Push latest OneDrive Excel once and exit)
 *   node sync_to_vercel.js --watch   (Auto-sync every time the OneDrive Excel file changes)
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const CONFIG_PATH = path.join(__dirname, "config.json");
const SYNC_CFG_PATH = path.join(__dirname, "vercel_sync.json");
const POLL_MS = 30 * 1000; // Check every 30 seconds in --watch mode

function loadJson(filePath) {
  try {
    if (!fs.existsSync(filePath)) return {};
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (err) {
    console.error(`[ERROR] Cannot parse ${path.basename(filePath)}:`, err.message);
    return {};
  }
}

function getSettings() {
  const localCfg = loadJson(CONFIG_PATH);
  const syncCfg = loadJson(SYNC_CFG_PATH);
  return {
    excelPath: process.env.EXCEL_PATH || syncCfg.excelPath || localCfg.excelPath || "",
    vercelUrl: (process.env.VERCEL_URL || syncCfg.vercelUrl || "https://it-device.vercel.app").replace(/\/+$/, ""),
    syncSecret: process.env.IT_SYNC_SECRET || syncCfg.syncSecret || ""
  };
}

let lastHash = "";

async function syncOnce(settings, force = false) {
  if (!settings.excelPath || !fs.existsSync(settings.excelPath)) {
    console.error(`[ERROR] Excel file not found: ${settings.excelPath || "(not set in config.json)"}`);
    return false;
  }
  if (!settings.syncSecret || settings.syncSecret === "PUT_YOUR_IT_SYNC_SECRET_HERE") {
    console.error("[ERROR] Missing IT_SYNC_SECRET in vercel_sync.json (must match Vercel Environment Variable IT_SYNC_SECRET).");
    return false;
  }

  let buf;
  try {
    buf = fs.readFileSync(settings.excelPath);
  } catch (err) {
    console.warn(`[WARN] Could not read Excel right now (may be saving): ${err.message}`);
    return false;
  }

  const hash = crypto.createHash("sha256").update(buf).digest("hex");
  if (!force && hash === lastHash) {
    return true; // Unchanged
  }

  const endpoint = `${settings.vercelUrl}/api/sync`;
  const now = new Date().toLocaleTimeString();
  console.log(`[${now}] Syncing ${(buf.length / 1024).toFixed(1)} KB -> ${endpoint} ...`);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${settings.syncSecret}`,
        "Content-Type": "application/octet-stream"
      },
      body: buf
    });
    const text = await res.text();
    if (!res.ok) {
      console.error(`[${now}] Sync FAILED (HTTP ${res.status}): ${text}`);
      return false;
    }
    lastHash = hash;
    console.log(`[${now}] Sync SUCCESS! ${text}`);
    return true;
  } catch (err) {
    console.error(`[${now}] Network error:`, err.message);
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const watchMode = args.includes("--watch");
  const settings = getSettings();

  if (!fs.existsSync(SYNC_CFG_PATH) && !process.env.IT_SYNC_SECRET) {
    fs.writeFileSync(
      SYNC_CFG_PATH,
      JSON.stringify(
        {
          vercelUrl: "https://it-device.vercel.app",
          syncSecret: "PUT_YOUR_IT_SYNC_SECRET_HERE"
        },
        null,
        2
      ),
      "utf8"
    );
    console.log("Created vercel_sync.json! Please put your IT_SYNC_SECRET inside vercel_sync.json and re-run.");
    process.exit(1);
  }

  console.log("=== IT Asset Hub -> Vercel Cloud Auto-Sync ===");
  console.log(`Source Excel : ${settings.excelPath}`);
  console.log(`Target Cloud : ${settings.vercelUrl}/api/sync`);
  console.log(`Mode         : ${watchMode ? "Watch (auto-sync every 30s on change)" : "One-shot"}`);
  console.log("");

  const ok = await syncOnce(settings, true);
  if (!watchMode) {
    process.exit(ok ? 0 : 1);
  }

  setInterval(() => {
    syncOnce(settings, false);
  }, POLL_MS);
}

main();
