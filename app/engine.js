// Pure Business Logic Engine for IT Device Lifecycle, Excel DATEDIF Age, and Dashboard Analytics
// Compatible with both Browser (window.AssetEngine) and Node.js (module.exports) for QA testing.

(function (root) {
  function parseFlexibleDate(val) {
    if (!val) return null;
    if (val instanceof Date && !isNaN(val.getTime())) {
      return new Date(val.getFullYear(), val.getMonth(), val.getDate());
    }
    // Excel serial number (e.g. 44761)
    if (typeof val === "number" && val > 20000 && val < 90000) {
      const utcDays = Math.floor(val - 25569);
      const d = new Date(utcDays * 86400 * 1000);
      return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    }
    const s = String(val).trim();
    if (!s) return null;
    // YYYY-MM-DD
    let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) {
      return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    }
    // M/D/YYYY
    m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (m) {
      return new Date(Number(m[3]), Number(m[1]) - 1, Number(m[2]));
    }
    const parsed = new Date(s);
    if (!isNaN(parsed.getTime())) {
      return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
    }
    return null;
  }

  function formatISODate(d) {
    const dt = parseFlexibleDate(d);
    if (!dt) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  }

  // Exact Excel DATEDIF(startDate, refDate, "m")
  function calcAgeMonths(startDateStr, refDate = new Date()) {
    const start = parseFlexibleDate(startDateStr);
    if (!start) return null;
    const ref = new Date(refDate.getFullYear(), refDate.getMonth(), refDate.getDate());
    if (start > ref) return 0;
    let months = (ref.getFullYear() - start.getFullYear()) * 12 + (ref.getMonth() - start.getMonth());
    if (ref.getDate() < start.getDate()) {
      months -= 1;
    }
    return Math.max(0, months);
  }

  // Exact Excel Columns U, V, W:
  // U: Less 3 Years (< 36 months)
  // V: 3-5 Years (36 <= months <= 60)
  // W: More 5 Years (> 60 months)
  function getAgeTier(ageMonths) {
    if (ageMonths === null || ageMonths === undefined) return "unknown";
    if (ageMonths < 36) return "lt3";
    if (ageMonths <= 60) return "3to5";
    return "gt5";
  }

  function formatAgeHuman(ageMonths, lang = "th") {
    if (ageMonths === null || ageMonths === undefined) {
      return lang === "th" ? "ไม่ระบุวันเริ่ม" : "No Start Date";
    }
    const yrs = Math.floor(ageMonths / 12);
    const mos = ageMonths % 12;
    if (lang === "th") {
      if (yrs === 0) return `${mos} เดือน`;
      return mos > 0 ? `${yrs} ปี ${mos} เดือน (${ageMonths} ด.)` : `${yrs} ปี (${ageMonths} ด.)`;
    }
    if (yrs === 0) return `${mos}m`;
    return mos > 0 ? `${yrs}y ${mos}m (${ageMonths}m)` : `${yrs}y (${ageMonths}m)`;
  }

  function normalizeStatus(raw) {
    const s = String(raw || "").trim().toLowerCase();
    if (!s) return "Inactive";
    if (s === "active" || s === "in use") return "Active";
    if (s === "inactive" || s === "in stock" || s === "spare") return "Inactive";
    if (s === "cut off" || s === "cutoff" || s === "deactive" || s === "retired" || s === "retired / disposed") return "Cut Off";
    if (s.includes("repair")) return "Under Repair";
    if (s.includes("return") || s.includes("borrow")) return "Pending Return";
    if (s.includes("lost") || s.includes("stolen")) return "Lost / Stolen";
    return "Active";
  }

  function isLegacyOS(osStr) {
    const s = String(osStr || "").toLowerCase();
    return s.includes("win7") || s.includes("windows 7") || s.includes("win 7") || s.includes("winxp") || s.includes("windows xp");
  }

  function enrichAsset(asset, refDate = new Date()) {
    const ageMonths = calcAgeMonths(asset.startDate, refDate);
    const ageTier = getAgeTier(ageMonths);
    const legacyOS = isLegacyOS(asset.os);
    return {
      ...asset,
      ageMonths,
      ageTier,
      less3Years: ageTier === "lt3",
      years3to5: ageTier === "3to5",
      more5Years: ageTier === "gt5",
      legacyOS
    };
  }

  function applyAssetUpdate(existing, updates, updatedBy, refDate = new Date()) {
    const pad = (n) => String(n).padStart(2, "0");
    const ts = `${refDate.getFullYear()}-${pad(refDate.getMonth() + 1)}-${pad(refDate.getDate())} ${pad(refDate.getHours())}:${pad(refDate.getMinutes())}`;
    const todayISO = formatISODate(refDate);

    const oldUser = (existing.user || "").trim();
    const newUser = (updates.user !== undefined ? updates.user : existing.user || "").trim();
    const oldDept = (existing.department || "").trim();
    const newDept = (updates.department !== undefined ? updates.department : existing.department || "").trim();
    const oldLoc = (existing.location || "").trim();
    const newLoc = (updates.location !== undefined ? updates.location : existing.location || "").trim();
    const oldStatus = existing.status;
    const newStatus = updates.status || existing.status;

    let remark = (updates.remark !== undefined ? updates.remark : existing.remark || "").trim();
    // Auto-record previous user history if transferred to a new user
    if (oldUser && newUser && oldUser.toLowerCase() !== newUser.toLowerCase() && !["spare", "spared", "it"].includes(oldUser.toLowerCase())) {
      const marker = `old ${oldUser}`;
      if (!remark.toLowerCase().includes(marker.toLowerCase())) {
        remark = remark ? `${remark} | ${marker}` : marker;
      }
    }

    // Auto-handle End Date on Cut Off / Reactivation
    let endDate = updates.endDate !== undefined ? updates.endDate : existing.endDate || "";
    if (newStatus === "Cut Off" && !endDate) {
      endDate = todayISO;
    } else if (newStatus === "Active" && oldStatus === "Cut Off" && updates.endDate === undefined) {
      endDate = "";
    }

    // Validate startDate <= endDate if both present
    const startISO = formatISODate(updates.startDate !== undefined ? updates.startDate : existing.startDate);
    const endISO = formatISODate(endDate);
    if (startISO && endISO && endISO < startISO) {
      return { error: "END_BEFORE_START" };
    }

    // Mandatory remark check for Under Repair / Lost / Stolen
    if ((newStatus === "Under Repair" || newStatus === "Lost / Stolen") && !remark) {
      return { error: "REMARK_REQUIRED" };
    }

    const updated = {
      ...existing,
      assetNo: updates.assetNo !== undefined ? updates.assetNo.trim() : existing.assetNo,
      serial: updates.serial !== undefined ? updates.serial.trim() : existing.serial,
      user: newUser,
      apu: updates.apu !== undefined ? updates.apu.trim() : existing.apu,
      department: newDept,
      section: updates.section !== undefined ? updates.section.trim() : existing.section,
      location: newLoc,
      startDate: startISO,
      endDate: endISO,
      status: newStatus,
      remark,
      note: updates.note !== undefined ? updates.note.trim() : existing.note,
      lastUpdatedBy: updatedBy,
      lastUpdatedAt: ts
    };

    const actions = [];
    if (oldStatus !== newStatus) actions.push("Status");
    if (oldUser !== newUser) actions.push("User Transfer");
    if (oldDept !== newDept || oldLoc !== newLoc) actions.push("Dept/Loc Move");
    if (formatISODate(existing.startDate) !== startISO) actions.push("Start Date");

    const log = {
      timestamp: ts,
      updatedBy,
      assetNo: updated.assetNo || "N/A",
      deviceName: updated.name,
      actionType: actions.length ? actions.join(", ") : "Update",
      statusChange: `${oldStatus} → ${newStatus}`,
      userChange: oldUser !== newUser ? `${oldUser || "—"} → ${newUser || "—"}` : (newUser || "—"),
      deptMove: `${oldDept || "—"} (${oldLoc || "—"}) → ${newDept || "—"} (${newLoc || "—"})`,
      remarks: remark
    };

    return { updated, log };
  }

  function computeDashboardStats(assets, refDate = new Date()) {
    const enriched = assets.map((a) => enrichAsset(a, refDate));
    const statusCounts = { Active: 0, Inactive: 0, "Cut Off": 0, "Under Repair": 0, "Pending Return": 0, "Lost / Stolen": 0 };
    const ageCounts = { lt3: 0, "3to5": 0, gt5: 0, unknown: 0 };
    const activeAgeCounts = { lt3: 0, "3to5": 0, gt5: 0, unknown: 0 };
    const byDept = {};
    const bySheet = {};
    let legacyOSActive = 0;

    enriched.forEach((a) => {
      statusCounts[a.status] = (statusCounts[a.status] || 0) + 1;
      ageCounts[a.ageTier]++;
      if (a.status === "Active") {
        activeAgeCounts[a.ageTier]++;
        if (a.legacyOS) legacyOSActive++;
        const dKey = a.department || "Unassigned";
        if (!byDept[dKey]) byDept[dKey] = { dept: dKey, total: 0, lt3: 0, "3to5": 0, gt5: 0 };
        byDept[dKey].total++;
        if (byDept[dKey][a.ageTier] !== undefined) byDept[dKey][a.ageTier]++;
      }
      const sKey = a.sheet || a.type || "Other";
      if (!bySheet[sKey]) {
        bySheet[sKey] = { sheet: sKey, total: 0, Active: 0, Inactive: 0, "Cut Off": 0, other: 0, lt3: 0, "3to5": 0, gt5: 0 };
      }
      bySheet[sKey].total++;
      if (a.status === "Active") bySheet[sKey].Active++;
      else if (a.status === "Inactive") bySheet[sKey].Inactive++;
      else if (a.status === "Cut Off") bySheet[sKey]["Cut Off"]++;
      else bySheet[sKey].other++;
      if (bySheet[sKey][a.ageTier] !== undefined) bySheet[sKey][a.ageTier]++;
    });

    const replacementPriority = enriched
      .filter((a) => a.status === "Active" && a.ageTier === "gt5")
      .sort((a, b) => (b.ageMonths || 0) - (a.ageMonths || 0));

    const upcoming3to5 = enriched
      .filter((a) => a.status === "Active" && a.ageTier === "3to5")
      .sort((a, b) => (b.ageMonths || 0) - (a.ageMonths || 0));

    const topDepartments = Object.values(byDept).sort((a, b) => b.total - a.total).slice(0, 10);
    const sheetBreakdown = Object.values(bySheet).sort((a, b) => b.total - a.total);

    return {
      total: enriched.length,
      statusCounts,
      ageCounts,
      activeAgeCounts,
      legacyOSActive,
      replacementPriority,
      upcoming3to5,
      topDepartments,
      sheetBreakdown,
      enriched
    };
  }

  const api = {
    parseFlexibleDate,
    formatISODate,
    calcAgeMonths,
    getAgeTier,
    formatAgeHuman,
    normalizeStatus,
    isLegacyOS,
    enrichAsset,
    applyAssetUpdate,
    computeDashboardStats
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.AssetEngine = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
