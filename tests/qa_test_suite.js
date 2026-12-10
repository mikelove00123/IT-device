const assert = require("assert");
const fs = require("fs");
const path = require("path");
const E = require("../app/engine.js");

// Load data.js into a sandboxed global window
global.window = {};
require("../app/data.js");
const INITIAL_ASSETS = global.window.INITIAL_ASSETS;

const REF_DATE = new Date(2026, 11, 9); // 2026-12-09 (matches workbook TODAY())
let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}\n         ${err.message}`);
    failed++;
  }
}

console.log("=== QA TEST ENGINEER SUITE: IT DEVICE LIFECYCLE HUB ===\n");

// 1. EXACT EXCEL DATEDIF & 3Y/5Y BUCKET TESTS
test("QA-01: Excel DATEDIF exact match for ST01 (2010-01-07 -> 203 months, >5Y)", () => {
  const m = E.calcAgeMonths("2010-01-07", REF_DATE);
  assert.strictEqual(m, 203);
  assert.strictEqual(E.getAgeTier(m), "gt5");
});

test("QA-02: Excel DATEDIF exact match for WST333 (2022-07-19 -> 52 months, 3-5Y)", () => {
  const m = E.calcAgeMonths("2022-07-19", REF_DATE);
  assert.strictEqual(m, 52);
  assert.strictEqual(E.getAgeTier(m), "3to5");
});

test("QA-03: Excel DATEDIF exact match for WST573 (2026-04-28 -> 7 months, <3Y)", () => {
  const m = E.calcAgeMonths("2026-04-28", REF_DATE);
  assert.strictEqual(m, 7);
  assert.strictEqual(E.getAgeTier(m), "lt3");
});

test("QA-04: Exact 3-Year (36m) and 5-Year (60m) boundaries", () => {
  assert.strictEqual(E.getAgeTier(35), "lt3");
  assert.strictEqual(E.getAgeTier(36), "3to5");
  assert.strictEqual(E.getAgeTier(60), "3to5");
  assert.strictEqual(E.getAgeTier(61), "gt5");
  assert.strictEqual(E.getAgeTier(null), "unknown");
});

test("QA-05: Flexible date parser handles M/D/YYYY, YYYY-MM-DD, and Excel serial dates", () => {
  assert.strictEqual(E.formatISODate("7/19/2022"), "2022-07-19");
  assert.strictEqual(E.formatISODate("2022-07-19"), "2022-07-19");
  assert.strictEqual(E.formatISODate(44761), "2022-07-19");
  assert.strictEqual(E.formatISODate(""), "");
});

// 2. END-USER UAT WORKFLOW TESTS
test("UAT-01: User Transfer & Department Move auto-appends 'old <user>' and creates Audit Log", () => {
  const wst333 = INITIAL_ASSETS.find((a) => a.name === "WST333");
  const res = E.applyAssetUpdate(wst333, {
    user: "somchai.de",
    department: "QA",
    location: "APU2"
  }, "haluekan.ta@company.com", REF_DATE);

  assert.ok(!res.error);
  assert.strictEqual(res.updated.user, "somchai.de");
  assert.strictEqual(res.updated.department, "QA");
  assert.strictEqual(res.updated.location, "APU2");
  assert.ok(res.updated.remark.includes("old Haluekan Tapasert"), "Expected old user history in remark");
  assert.ok(res.log.actionType.includes("User Transfer"));
  assert.ok(res.log.actionType.includes("Dept/Loc Move"));
});

test("UAT-02: Setting Status = Cut Off auto-fills End Date to today", () => {
  const wst = INITIAL_ASSETS.find((a) => a.name === "WST333");
  const res = E.applyAssetUpdate(wst, { status: "Cut Off", user: "" }, "it@company.com", REF_DATE);
  assert.ok(!res.error);
  assert.strictEqual(res.updated.endDate, "2026-12-09");
});

test("UAT-03: Guard blocks impossible End Date < Start Date", () => {
  const wst = INITIAL_ASSETS.find((a) => a.name === "WST333");
  const res = E.applyAssetUpdate(wst, { startDate: "2025-01-01", endDate: "2024-01-01" }, "it@company.com", REF_DATE);
  assert.strictEqual(res.error, "END_BEFORE_START");
});

test("UAT-04: Guard blocks Under Repair / Lost without Remark", () => {
  const wst = INITIAL_ASSETS.find((a) => a.name === "WST333");
  const res1 = E.applyAssetUpdate(wst, { status: "Under Repair", remark: "" }, "it@company.com", REF_DATE);
  assert.strictEqual(res1.error, "REMARK_REQUIRED");
  const res2 = E.applyAssetUpdate(wst, { status: "Lost / Stolen", remark: "   " }, "it@company.com", REF_DATE);
  assert.strictEqual(res2.error, "REMARK_REQUIRED");
});

test("UAT-05: Dashboard Analytics math reconciles 100% and Replacement Priority is strictly Active & >5Y", () => {
  const stats = E.computeDashboardStats(INITIAL_ASSETS, REF_DATE);
  const sumStatus = Object.values(stats.statusCounts).reduce((a, b) => a + b, 0);
  const sumAge = Object.values(stats.ageCounts).reduce((a, b) => a + b, 0);
  assert.strictEqual(sumStatus, stats.total);
  assert.strictEqual(sumAge, stats.total);
  assert.ok(stats.replacementPriority.length > 0, "Should detect Active >5Y devices");
  stats.replacementPriority.forEach((d) => {
    assert.strictEqual(d.status, "Active");
    assert.ok(d.ageMonths > 60, `Expected >60m, got ${d.ageMonths}`);
  });
  assert.ok(stats.legacyOSActive >= 2, "Should detect Active Win7 devices (ST01, WST024)");
});

// 3. STATIC DOM & BILINGUAL I18N INTEGRITY TESTS
test("QA-06: Every getElementById() in app.js exists in index.html", () => {
  const html = fs.readFileSync(path.join(__dirname, "../app/index.html"), "utf8");
  const js = fs.readFileSync(path.join(__dirname, "../app/app.js"), "utf8");
  const ids = [...js.matchAll(/getElementById\(["']([^"']+)["']\)/g)].map((m) => m[1]);
  const missing = [...new Set(ids)].filter((id) => !html.includes(`id="${id}"`));
  assert.deepStrictEqual(missing, [], `Missing DOM IDs in index.html: ${missing.join(", ")}`);
});

test("QA-07: Every data-i18n key in index.html exists in BOTH TH and EN dictionaries", () => {
  const html = fs.readFileSync(path.join(__dirname, "../app/index.html"), "utf8");
  const js = fs.readFileSync(path.join(__dirname, "../app/app.js"), "utf8");
  const keys = [...html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)].map((m) => m[1]);
  const uniqueKeys = [...new Set(keys)];
  const thBlock = js.slice(js.indexOf("th: {"), js.indexOf("en: {"));
  const enBlock = js.slice(js.indexOf("en: {"), js.indexOf("let state ="));
  const missingTH = uniqueKeys.filter((k) => !new RegExp(`\\b${k}\\s*:`).test(thBlock));
  const missingEN = uniqueKeys.filter((k) => !new RegExp(`\\b${k}\\s*:`).test(enBlock));
  assert.deepStrictEqual(missingTH, [], `Missing TH i18n keys: ${missingTH.join(", ")}`);
  assert.deepStrictEqual(missingEN, [], `Missing EN i18n keys: ${missingEN.join(", ")}`);
});

test("QA-08: Human-readable age formatter (TH & EN)", () => {
  assert.strictEqual(E.formatAgeHuman(52, "th"), "4 ปี 4 เดือน (52 ด.)");
  assert.strictEqual(E.formatAgeHuman(52, "en"), "4y 4m (52m)");
  assert.strictEqual(E.formatAgeHuman(7, "th"), "7 เดือน");
  assert.strictEqual(E.formatAgeHuman(null, "th"), "ไม่ระบุวันเริ่ม");
});

test("QA-09: Reactivating Cut Off device back to Active clears End Date", () => {
  const cutoff = INITIAL_ASSETS.find((a) => a.name === "WST033");
  assert.strictEqual(cutoff.status, "Cut Off");
  const res = E.applyAssetUpdate(cutoff, { status: "Active", user: "new.user" }, "it@company.com", REF_DATE);
  assert.ok(!res.error);
  assert.strictEqual(res.updated.status, "Active");
  assert.strictEqual(res.updated.endDate, "");
});

test("QA-10: XSS / Special character escaping helper is present in app.js", () => {
  const js = fs.readFileSync(path.join(__dirname, "../app/app.js"), "utf8");
  assert.ok(js.includes("const esc = (s)"), "Expected HTML esc() helper in app.js");
  assert.ok(js.includes("esc(a.name)"), "Expected escaped device names in table rendering");
});

test("QA-11: No data-i18n element wraps a child element with id= (prevents textContent wipe bug)", () => {
  const html = fs.readFileSync(path.join(__dirname, "../app/index.html"), "utf8");
  const matches = [...html.matchAll(/<([a-z0-9]+)[^>]*data-i18n="[^"]+"[^>]*>([\s\S]*?)<\/\1>/gi)];
  const broken = matches.filter((m) => /\bid="/i.test(m[2])).map((m) => m[0].slice(0, 80));
  assert.deepStrictEqual(broken, [], `data-i18n element wraps child id: ${broken.join(" | ")}`);
});

test("QA-12: Strictly Read-Only mode — app.js never writes or mutates Excel data", () => {
  const js = fs.readFileSync(path.join(__dirname, "../app/app.js"), "utf8");
  assert.ok(!js.includes("/api/patch-row"), "Should not call /api/patch-row in Read-Only mode");
  assert.ok(!js.includes("/api/sync"), "Frontend should never push to /api/sync");
  assert.ok(!js.includes("/api/save"), "Frontend should never call /api/save");
});

console.log(`\n=== QA SUMMARY: ${passed} PASSED, ${failed} FAILED ===`);
process.exit(failed > 0 ? 1 : 0);
