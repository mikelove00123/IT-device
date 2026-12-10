(() => {
  const E = window.AssetEngine;

  // =========================================================================
  // 1. BILINGUAL I18N (TH / EN)
  // =========================================================================
  const I18N = {
    th: {
      appTitle: "IT Asset Hub",
      navOverview: "ภาพรวม",
      navDevices: "อุปกรณ์ทั้งหมด",
      navReplacement: "วางแผนเปลี่ยนเครื่อง",
      btnRefresh: "รีเฟรช",
      btnOpenFile: "เปิดไฟล์",
      btnExportCsv: "ส่งออกรายงาน CSV",
      btnExportFiltered: "ส่งออกรายการที่กรอง (CSV)",
      btnExportReplace: "ส่งออกรายการเปลี่ยนเครื่อง (CSV)",
      btnReset: "ล้างตัวกรอง",
      overviewTitle: "ภาพรวมอุปกรณ์ไอทีทั้งหมด",
      overviewSub: "ดึงข้อมูลล่าสุดจาก IT Devices Information.xlsx แบบ Read-Only (ปลอดภัย 100% ไม่แก้ไขไฟล์ต้นทาง)",
      chartAgeTitle: "สัดส่วนอายุเครื่อง (Age Tier)",
      donutCenterLabel: "เครื่อง",
      chartSheetTitle: "แยกตามหมวดหมู่ (Sheet)",
      chartSubOsTitle: "แยกตาม SubType / OS",
      chartDeptTitle: "จำนวนเครื่องแยกตามแผนก (Top 10)",
      chartLocTitle: "แยกตามสถานที่ / อาคาร (Top 10 Location)",
      chartYearTitle: "แนวโน้มการเริ่มใช้งานรายปี (Start Year — คลิกแท่งปีเพื่อกรอง)",
      sheetTableTitle: "ตารางสรุปแบบโต้ตอบ (คลิกแถวเพื่อกรองกราฟทั้งหมด)",
      btnOpenFilteredTable: "ดูในตารางทั้งหมด →",
      btnClearAllFilters: "ล้างตัวกรองทั้งหมด",
      slicerHint: "💡 คลิกที่กราฟ การ์ด หรือแท่งข้อมูลใดก็ได้ เพื่อกรองทุกกราฟพร้อมกันแบบ Power BI",
      devicesTitle: "รายการอุปกรณ์ทั้งหมด",
      devicesSub: "เลือกแท็บหมวดหมู่ กรองตาม SubType แผนก สถานะ หรือคลิกที่แถวเพื่อดูข้อมูลครบทุกช่อง",
      replacePageTitle: "วางแผนเปลี่ยนเครื่อง (Replacement Planner)",
      replacePageSub: "คัดเฉพาะอุปกรณ์ที่ยัง Active อยู่ แยกตามเกณฑ์อายุเกิน 5 ปี, 3–5 ปี และ OS เก่า (Win7/XP)",
      searchPlaceholder: "ค้นหาชื่อเครื่อง (WST...), User, Asset No., S/N, แผนก, IP...",
      colSheet: "หมวดหมู่ (Sheet)",
      colSheetSubType: "Sheet / SubType",
      colTotal: "ทั้งหมด",
      colName: "ชื่อเครื่อง",
      colAssetSn: "Asset No. / S/N",
      colUser: "ผู้ใช้งาน (User)",
      colDeptLoc: "แผนก / สถานที่",
      colOS: "OS / รุ่น",
      colStartDate: "เริ่มใช้งาน",
      colAge: "อายุเครื่อง",
      colAgeTier: "เกณฑ์ 3 ปี / 5 ปี",
      colStatus: "สถานะ",
      stActive: "ใช้งานอยู่",
      stInactive: "พักงาน / สำรอง",
      stCutOff: "เลิกใช้งาน",
      stRepair: "ส่งซ่อม",
      stReturn: "รอรับคืน",
      stLost: "สูญหาย",
      ageLt3: "< 3 ปี (ปกติ)",
      age3to5: "3–5 ปี (เตรียมเปลี่ยน)",
      ageGt5: "> 5 ปี (ควรเปลี่ยน)",
      ageUnknown: "ไม่ระบุวันเริ่ม",
      kpiTotal: "อุปกรณ์ทั้งหมด",
      kpiActive: "ใช้งานอยู่ (Active)",
      kpiInactive: "พักงาน / สำรอง",
      kpiCutOff: "เลิกใช้งาน (Cut Off)",
      kpi3to5: "Active 3–5 ปี",
      kpiGt5: "Active เกิน 5 ปี!",
      allSubTypes: "ทุก SubType",
      allDepts: "ทุกแผนก",
      allStatuses: "ทุกสถานะ",
      allAges: "ทุกช่วงอายุ",
      allSheetsLabel: "ทั้งหมด (ทุก Sheet)",
      repTabGt5: "🔥 เกิน 5 ปี (>60 ด.)",
      repTab3to5: "⏳ ครบ 3–5 ปี (36–60 ด.)",
      repTabOs: "🛡️ OS เก่า (Win7 / WinXP)",
      legacyOsTag: "OS เก่า (Win7/XP)",
      emptyTable: "ไม่พบข้อมูลที่ตรงตามเงื่อนไข",
      toastRefreshed: "รีเฟรชข้อมูลล่าสุดจากไฟล์เรียบร้อย!",
      toastExported: "ส่งออกไฟล์ CSV เรียบร้อยแล้ว!",
      btnLock: "ล็อกออก",
      authTitle: "เข้าสู่ระบบทีม IT",
      authSub: "กรอกรหัสผ่านเพื่อดูข้อมูลอุปกรณ์จริงบน Cloud",
      authPlaceholder: "กรอกรหัสผ่าน (Passcode)...",
      authSubmit: "ปลดล็อกแดชบอร์ด",
      authDemo: "ดูข้อมูลตัวอย่าง (Sample Data) แทน",
      authWrong: "รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่",
      authLocked: "ล็อกหน้าจอเรียบร้อยแล้ว",
      cloudNoFile: "ยังไม่ได้ Sync ไฟล์ขึ้น Cloud — รัน start_vercel_sync.bat บนเครื่อง IT เพื่อส่งข้อมูลล่าสุด"
    },
    en: {
      appTitle: "IT Asset Hub",
      navOverview: "Overview",
      navDevices: "All Devices",
      navReplacement: "Replacement Plan",
      btnRefresh: "Refresh",
      btnOpenFile: "Open File",
      btnExportCsv: "Export CSV Report",
      btnExportFiltered: "Export Filtered (CSV)",
      btnExportReplace: "Export Replacement List (CSV)",
      btnReset: "Reset",
      overviewTitle: "IT Asset Executive Overview",
      overviewSub: "Live Read-Only view pulled from IT Devices Information.xlsx (100% safe, never overwrites source file)",
      chartAgeTitle: "Fleet Age Distribution",
      donutCenterLabel: "Units",
      chartSheetTitle: "By Category (Sheet)",
      chartSubOsTitle: "By SubType / OS",
      chartDeptTitle: "Top 10 Departments by Age Tier",
      chartLocTitle: "Top 10 Locations / Buildings",
      chartYearTitle: "Deployment Trend by Start Year (Click any year to filter)",
      sheetTableTitle: "Interactive Category Summary (Click any row to cross-filter)",
      btnOpenFilteredTable: "Open in All Devices →",
      btnClearAllFilters: "Clear All Filters",
      slicerHint: "💡 Click any chart bar, donut slice, or KPI card to cross-filter all visuals like Power BI",
      devicesTitle: "All IT Devices",
      devicesSub: "Switch Sheet tabs, filter by SubType, Dept, Status, or click any row for full details",
      replacePageTitle: "Hardware Replacement Planner",
      replacePageSub: "Active devices grouped by >5 Years overdue, 3–5 Years upcoming, and Legacy OS (Win7/XP)",
      searchPlaceholder: "Search Name (WST...), User, Asset No., S/N, Dept, IP...",
      colSheet: "Category (Sheet)",
      colSheetSubType: "Sheet / SubType",
      colTotal: "Total",
      colName: "Device Name",
      colAssetSn: "Asset No. / S/N",
      colUser: "Current User",
      colDeptLoc: "Dept / Location",
      colOS: "OS / Model",
      colStartDate: "Start Date",
      colAge: "Device Age",
      colAgeTier: "3Y / 5Y Tier",
      colStatus: "Status",
      stActive: "Active",
      stInactive: "Inactive / Spare",
      stCutOff: "Cut Off",
      stRepair: "Under Repair",
      stReturn: "Pending Return",
      stLost: "Lost / Stolen",
      ageLt3: "< 3 Years",
      age3to5: "3–5 Years",
      ageGt5: "> 5 Years",
      ageUnknown: "No Start Date",
      kpiTotal: "Total Devices",
      kpiActive: "Active (In Use)",
      kpiInactive: "Inactive / Spare",
      kpiCutOff: "Cut Off (Retired)",
      kpi3to5: "Active 3–5 Years",
      kpiGt5: "Active > 5 Years!",
      allSubTypes: "All SubTypes",
      allDepts: "All Departments",
      allStatuses: "All Statuses",
      allAges: "All Age Tiers",
      allSheetsLabel: "All Sheets",
      repTabGt5: "🔥 Over 5 Years (>60m)",
      repTab3to5: "⏳ 3–5 Years (36–60m)",
      repTabOs: "🛡️ Legacy OS (Win7 / XP)",
      legacyOsTag: "Legacy OS (Win7/XP)",
      emptyTable: "No matching devices found.",
      toastRefreshed: "Refreshed live data from Excel!",
      toastExported: "CSV report exported!",
      btnLock: "Lock",
      authTitle: "IT Team Access",
      authSub: "Enter Passcode to view live Cloud inventory data",
      authPlaceholder: "Enter Passcode...",
      authSubmit: "Unlock Dashboard",
      authDemo: "View Sample Data instead",
      authWrong: "Incorrect passcode. Please try again.",
      authLocked: "Session locked.",
      cloudNoFile: "No synced file on Cloud yet — run start_vercel_sync.bat from the IT workstation."
    }
  };

  let state = {
    lang: localStorage.getItem("it_hub_lang_v3") || "th",
    theme: localStorage.getItem("it_hub_theme_v3") || "light",
    assets: window.INITIAL_ASSETS || [],
    sourceName: "Sample Data",
    lastRefreshed: "",
    filterSheet: "",
    filterSubType: "",
    filterDept: "",
    filterStatus: "",
    filterAge: "",
    searchQuery: "",
    replaceTab: "gt5", // gt5 | 3to5 | legacyOs
    subOsMode: "subType", // subType | os
    bi: { sheet: "", status: "", age: "", dept: "", loc: "", subType: "", os: "", year: "" },
    currentPage: 1,
    pageSize: 100
  };

  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const toast = (msg, kind = "ok") => {
    const w = document.getElementById("toastWrap");
    const el = document.createElement("div");
    el.className = `toast ${kind}`;
    el.textContent = msg;
    w.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  };

  const getSubType = (a) => {
    const s2 = (a.subType2 || "").trim();
    const s1 = (a.subType || "").trim();
    const raw = (s2 && s2.toLowerCase() !== s1.toLowerCase()) ? s2 : (s1 || s2 || a.type || "");
    if (!raw) return "";
    const low = raw.toLowerCase();
    if (low === "laptop") return "Laptop";
    if (low === "desktop") return "Desktop";
    if (low === "dectphone") return "Dectphone";
    if (low === "deskphone") return "DeskPhone";
    return raw;
  };

  const statusTag = (st) => {
    const map = {
      Active: ["tag-green", "stActive"],
      Inactive: ["tag-blue", "stInactive"],
      "Cut Off": ["tag-slate", "stCutOff"],
      "Under Repair": ["tag-amber", "stRepair"],
      "Pending Return": ["tag-amber", "stReturn"],
      "Lost / Stolen": ["tag-red", "stLost"]
    };
    const [cls, key] = map[st] || ["tag-green", "stActive"];
    return `<span class="tag ${cls}">${t(key)}</span>`;
  };

  const ageTag = (tier) => {
    const map = {
      lt3: ["tag-green", "ageLt3"],
      "3to5": ["tag-amber", "age3to5"],
      gt5: ["tag-red", "ageGt5"],
      unknown: ["tag-slate", "ageUnknown"]
    };
    const [cls, key] = map[tier] || map.unknown;
    return `<span class="tag ${cls}">${t(key)}</span>`;
  };

  // =========================================================================
  // 2. READ-ONLY EXCEL PARSER (AUTO-PULL FROM SERVER / LOCAL FILE)
  // =========================================================================
  const parseWorkbookBuffer = (arrayBuffer, sourceLabel) => {
    if (typeof XLSX === "undefined") {
      toast("SheetJS unavailable", "err");
      return false;
    }
    try {
      const wb = XLSX.read(new Uint8Array(arrayBuffer), { type: "array", cellDates: true });
      const targetSheets = ["Computer", "Server", "Network", "Handheld", "Telephone", "Printer", "Other"];
      const loaded = [];
      let uid = 1;

      targetSheets.forEach((sName) => {
        if (!wb.Sheets[sName]) return;
        const rows = XLSX.utils.sheet_to_json(wb.Sheets[sName], { defval: "" });
        rows.forEach((r) => {
          const get = (...keys) => {
            for (const k of keys) {
              for (const rk of Object.keys(r)) {
                if (rk.replace(/\s+/g, " ").trim().toLowerCase() === k.toLowerCase()) {
                  const v = r[rk];
                  if (v !== undefined && v !== null && String(v).trim() !== "") return v;
                }
              }
            }
            return "";
          };
          let nameVal = String(get("Name", "Device Name") || "").trim();
          let userVal = String(get("User", "Guacamole User", "Terminal User") || "").trim();
          let specVal = String(get("Specification", "Detail", "Name2") || "").trim();
          const typeVal = String(get("Type") || sName).trim();
          if (sName === "Network") {
            const devName = String(get("Device Name") || "").trim();
            specVal = nameVal;
            nameVal = devName || nameVal;
          } else if (sName === "Telephone") {
            const ext = String(get("Ext") || "").trim();
            userVal = nameVal;
            nameVal = ext ? `EXT-${ext}` : nameVal;
          }
          if (!nameVal && !get("IP Address", "IP address") && !get("Asset No.", "S/N", "Serial")) return;

          loaded.push({
            id: `${sName.slice(0, 3).toUpperCase()}-${uid++}`,
            sheet: sName,
            no: get("No") || uid,
            type: typeVal,
            subType: String(get("SubType") || "").trim(),
            subType2: String(get("SubType2", "SubType") || "").trim(),
            name: nameVal || `${typeVal}-${get("IP Address", "IP address") || uid}`,
            user: userVal,
            apu: String(get("APU") || "").trim(),
            department: String(get("Department", "Section") || "").trim(),
            section: String(get("Section") || "").trim(),
            location: String(get("Location") || "").trim(),
            os: String(get("OS") || "").trim(),
            spec: specVal,
            purpose: String(get("Purpose", "Deploy Detail") || "").trim(),
            remark: String(get("Remark") || "").trim(),
            serial: String(get("S/N", "Serial") || (sName === "Network" ? get("Remark") : "") || "").trim(),
            assetNo: String(get("Asset No.") || "").trim(),
            startDate: E.formatISODate(get("Start Date")),
            endDate: E.formatISODate(get("End Date")),
            status: E.normalizeStatus(get("Status", "status")),
            note: String(get("Note") || "").trim(),
            ip: String(get("IP Address", "IP address") || "").trim()
          });
        });
      });

      if (!loaded.length) return false;
      state.assets = loaded;
      state.sourceName = sourceLabel;
      state.lastRefreshed = new Date().toTimeString().slice(0, 5);
      renderAll();
      return true;
    } catch (err) {
      toast("Excel load error: " + err.message, "err");
      return false;
    }
  };

  const openAuthOverlay = () => {
    const ov = document.getElementById("authOverlay");
    if (!ov) return;
    ov.classList.add("open");
    ov.setAttribute("aria-hidden", "false");
    ov.removeAttribute("inert");
    const errEl = document.getElementById("authErrorMsg");
    if (errEl) errEl.style.display = "none";
    setTimeout(() => document.getElementById("authPasscodeInput")?.focus(), 80);
  };

  const closeAuthOverlay = () => {
    const ov = document.getElementById("authOverlay");
    if (!ov) return;
    ov.classList.remove("open");
    ov.setAttribute("aria-hidden", "true");
    ov.setAttribute("inert", "");
  };

  const fetchLiveWorkbook = async (notify = false) => {
    if (window.location.protocol === "file:") return false;
    try {
      const cfgRes = await fetch("/api/config", { credentials: "same-origin" });
      if (!cfgRes.ok) return false;
      const cfg = await cfgRes.json();

      // Vercel Cloud Passcode Gate
      if (cfg.mode === "vercel-cloud") {
        const lockBtn = document.getElementById("btnLockSession");
        if (cfg.requiresAuth && !cfg.authenticated) {
          if (lockBtn) lockBtn.style.display = "none";
          openAuthOverlay();
          return false;
        }
        if (lockBtn) lockBtn.style.display = cfg.requiresAuth ? "inline-flex" : "none";
        closeAuthOverlay();
        if (!cfg.blobConfigured) return false;
      } else if (!cfg.exists) {
        return false;
      }

      const wbRes = await fetch("/api/workbook", { credentials: "same-origin" });
      if (wbRes.status === 401) {
        openAuthOverlay();
        return false;
      }
      if (!wbRes.ok) {
        if (cfg.mode === "vercel-cloud" && wbRes.status === 404 && notify) {
          toast(t("cloudNoFile"), "err");
        }
        return false;
      }
      const syncedAt = wbRes.headers.get("X-Synced-At");
      const buf = await wbRes.arrayBuffer();
      const label = cfg.mode === "vercel-cloud" ? "Cloud Sync" : (cfg.fileName || "IT Devices Information.xlsx");
      const ok = parseWorkbookBuffer(buf, label);
      if (ok && syncedAt) {
        const d = new Date(syncedAt);
        if (!Number.isNaN(d.getTime())) {
          state.lastRefreshed = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          renderAll();
        }
      }
      if (ok && notify) toast(t("toastRefreshed"), "ok");
      return ok;
    } catch {
      return false;
    }
  };

  // =========================================================================
  // 3. POWER BI INTERACTIVE CROSS-FILTERING ENGINE & 6 VISUAL CHARTS
  // =========================================================================
  const normOS = (osStr) => {
    const s = String(osStr || "").trim();
    if (!s || s === "-") return "";
    const low = s.toLowerCase();
    if (low.includes("win 11") || low.includes("win11")) return "Windows 11";
    if (low.includes("win 10") || low.includes("win10")) return "Windows 10";
    if (low.includes("win7") || low.includes("win 7") || low.includes("windows 7")) return "Windows 7 (Legacy)";
    if (low.includes("xp")) return "Windows XP (Legacy)";
    if (low.includes("svr") || low.includes("server")) return "Windows Server";
    if (low.includes("linux") || low.includes("ubuntu") || low.includes("debian")) return "Linux";
    if (low.includes("android")) return "Android";
    return s;
  };

  const getStartYear = (startDate) => (startDate && /^\d{4}/.test(startDate) ? startDate.slice(0, 4) : "");

  const toggleBi = (key, val) => {
    state.bi[key] = state.bi[key] === val ? "" : val;
    renderOverview();
  };

  const clearBiFilters = () => {
    Object.keys(state.bi).forEach((k) => (state.bi[k] = ""));
    renderOverview();
  };

  const filterEnrichedByBi = (allEnriched, excludeKey = null) => {
    const f = state.bi;
    return allEnriched.filter((a) => {
      if (excludeKey !== "sheet" && f.sheet && (a.sheet || a.type) !== f.sheet) return false;
      if (excludeKey !== "status" && f.status && a.status !== f.status) return false;
      if (excludeKey !== "age" && f.age && a.ageTier !== f.age) return false;
      if (excludeKey !== "dept" && f.dept && (a.department || "Unassigned") !== f.dept) return false;
      if (excludeKey !== "loc" && f.loc && (a.location || "Unassigned") !== f.loc) return false;
      if (excludeKey !== "subType" && f.subType && getSubType(a) !== f.subType) return false;
      if (excludeKey !== "os" && f.os && normOS(a.os) !== f.os) return false;
      if (excludeKey !== "year" && f.year && getStartYear(a.startDate) !== f.year) return false;
      return true;
    });
  };

  const renderOverview = () => {
    const allEnriched = state.assets.map((a) => E.enrichAsset(a));
    const filtered = filterEnrichedByBi(allEnriched, null);
    const stats = E.computeDashboardStats(filtered);
    const totalAll = allEnriched.length;

    const meta = document.getElementById("liveSourceText");
    meta.textContent = `${state.sourceName} • ${totalAll} ${state.lang === "th" ? "รายการ" : "items"}${state.lastRefreshed ? ` (${state.lastRefreshed})` : ""}`;

    // 0. SLICER CHIPS BAR
    const activeEntries = Object.entries(state.bi).filter(([, v]) => Boolean(v));
    const chipsBox = document.getElementById("slicerChips");
    const btnClear = document.getElementById("btnClearBiFilters");
    const btnViewTbl = document.getElementById("btnViewFilteredInTable");
    if (activeEntries.length) {
      const lblMap = { sheet: "Sheet", status: "Status", age: "Age", dept: "Dept", loc: "Location", subType: "SubType", os: "OS", year: "Year" };
      chipsBox.innerHTML = `<span style="font-weight:700;font-size:12.5px;">🔍 ${filtered.length} / ${totalAll}:</span>` +
        activeEntries.map(([k, v]) => `<button type="button" class="slicer-chip" data-rm-bi="${k}">${lblMap[k]}: ${esc(v)} &times;</button>`).join("");
      chipsBox.querySelectorAll("[data-rm-bi]").forEach((b) => b.addEventListener("click", () => toggleBi(b.dataset.rmBi, state.bi[b.dataset.rmBi])));
      btnClear.style.display = "inline-flex";
      btnViewTbl.style.display = "inline-flex";
    } else {
      chipsBox.innerHTML = `<span class="slicer-empty">${t("slicerHint")}</span>`;
      btnClear.style.display = "none";
      btnViewTbl.style.display = "none";
    }

    // 1. 6 INTERACTIVE KPI CARDS (Cross-Filter on click!)
    const kpis = [
      { label: t("kpiTotal"), num: stats.total, icon: "🖥️", accent: "#2563eb", soft: "var(--brand-soft)", foot: state.lang === "th" ? `${stats.sheetBreakdown.length} หมวดหมู่` : `${stats.sheetBreakdown.length} sheets`, selected: false, click: () => clearBiFilters() },
      { label: t("kpiActive"), num: stats.statusCounts.Active || 0, icon: "✅", accent: "#10b981", soft: "var(--green-soft)", foot: state.lang === "th" ? `${stats.total ? ((stats.statusCounts.Active / stats.total) * 100).toFixed(1) : 0}% ของที่กรอง` : `${stats.total ? ((stats.statusCounts.Active / stats.total) * 100).toFixed(1) : 0}% of view`, selected: state.bi.status === "Active", click: () => toggleBi("status", "Active") },
      { label: t("kpiInactive"), num: stats.statusCounts.Inactive || 0, icon: "📦", accent: "#3b82f6", soft: "var(--brand-soft)", foot: state.lang === "th" ? "พร้อมใช้ / สำรอง" : "Spare / Stock", selected: state.bi.status === "Inactive", click: () => toggleBi("status", "Inactive") },
      { label: t("kpiCutOff"), num: stats.statusCounts["Cut Off"] || 0, icon: "🗄️", accent: "#64748b", soft: "var(--slate-soft)", foot: state.lang === "th" ? "เลิกใช้งานแล้ว" : "Retired", selected: state.bi.status === "Cut Off", click: () => toggleBi("status", "Cut Off") },
      { label: t("kpi3to5"), num: stats.ageCounts["3to5"], icon: "⏳", accent: "#f59e0b", soft: "var(--amber-soft)", foot: state.lang === "th" ? "36–60 เดือน" : "36–60 months", selected: state.bi.age === "3to5", click: () => toggleBi("age", "3to5") },
      { label: t("kpiGt5"), num: stats.ageCounts.gt5, icon: "🔥", accent: "#ef4444", soft: "var(--red-soft)", foot: state.lang === "th" ? "เกิน 60 เดือน" : "> 60 months", selected: state.bi.age === "gt5", click: () => toggleBi("age", "gt5") }
    ];
    const grid = document.getElementById("kpiGrid");
    grid.innerHTML = kpis.map((k, i) => `
      <div class="kpi-card ${k.selected ? "bi-selected" : ""}" style="--accent:${k.accent};--accent-soft:${k.soft}" data-kpi="${i}">
        <div class="kpi-head"><span class="kpi-label">${k.label}</span><span class="kpi-icon">${k.icon}</span></div>
        <div class="kpi-num">${k.num}</div>
        <div class="kpi-foot"><span>${k.foot}</span><span>${k.selected ? "✓" : "⚡"}</span></div>
      </div>
    `).join("");
    grid.querySelectorAll("[data-kpi]").forEach((el) => el.addEventListener("click", () => kpis[Number(el.dataset.kpi)].click()));

    // Legacy OS badge (click to cross-filter OS = Windows 7 Legacy)
    const osBadge = document.getElementById("legacyOsBadge");
    const legacyCnt = filtered.filter((a) => a.legacyOS).length;
    if (legacyCnt > 0) {
      osBadge.style.display = "inline-flex";
      osBadge.textContent = `⚠️ ${legacyCnt} ${t("legacyOsTag")}`;
      osBadge.style.cursor = "pointer";
      osBadge.onclick = () => { state.subOsMode = "os"; toggleBi("os", "Windows 7 (Legacy)"); };
    } else {
      osBadge.style.display = "none";
    }

    // 2. VISUAL 1: AGE LIFECYCLE DONUT (Cross-filter on click)
    const ageScope = filterEnrichedByBi(allEnriched, "age");
    const ageCounts = { lt3: 0, "3to5": 0, gt5: 0, unknown: 0 };
    ageScope.forEach((a) => ageCounts[a.ageTier]++);
    const ageTotal = ageScope.length;
    document.getElementById("donutCenterCount").textContent = filtered.length;
    const segs = [
      { key: "lt3", label: t("ageLt3"), val: ageCounts.lt3, color: "#10b981" },
      { key: "3to5", label: t("age3to5"), val: ageCounts["3to5"], color: "#f59e0b" },
      { key: "gt5", label: t("ageGt5"), val: ageCounts.gt5, color: "#ef4444" },
      { key: "unknown", label: t("ageUnknown"), val: ageCounts.unknown, color: "#94a3b8" }
    ];
    const r = 60, cx = 80, cy = 80, circ = 2 * Math.PI * r;
    let offset = 0;
    const svgParts = [`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--surface-subtle)" stroke-width="20" />`];
    segs.forEach((s) => {
      if (!ageTotal || !s.val) return;
      const len = (s.val / ageTotal) * circ;
      const dim = state.bi.age && state.bi.age !== s.key ? "0.28" : "1";
      svgParts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="20" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})" style="cursor:pointer;opacity:${dim};transition:opacity 0.2s" data-slice-age="${s.key}" />`);
      offset += len;
    });
    const donutSvg = document.getElementById("ageDonutSvg");
    donutSvg.innerHTML = svgParts.join("");
    donutSvg.querySelectorAll("[data-slice-age]").forEach((c) => c.addEventListener("click", () => toggleBi("age", c.dataset.sliceAge)));

    const leg = document.getElementById("ageDonutLegend");
    leg.innerHTML = segs.map((s) => {
      const pct = ageTotal ? ((s.val / ageTotal) * 100).toFixed(1) : "0.0";
      const cls = state.bi.age ? (state.bi.age === s.key ? "bi-selected" : "bi-dimmed") : "";
      return `
        <button type="button" class="legend-btn bi-clickable ${cls}" data-age-bi="${s.key}">
          <span style="display:flex;align-items:center;gap:8px;font-weight:600;"><span class="dot" style="background:${s.color}"></span>${s.label}</span>
          <span class="mono"><strong>${s.val}</strong> (${pct}%)</span>
        </button>
      `;
    }).join("");
    leg.querySelectorAll("[data-age-bi]").forEach((b) => b.addEventListener("click", () => toggleBi("age", b.dataset.ageBi)));

    // 3. VISUAL 2: CATEGORY / SHEET BAR CHART
    const sheetScope = filterEnrichedByBi(allEnriched, "sheet");
    const shMap = {};
    sheetScope.forEach((a) => { const k = a.sheet || "Other"; shMap[k] = (shMap[k] || 0) + 1; });
    const shArr = Object.entries(shMap).sort((a, b) => b[1] - a[1]);
    const shMax = shArr.length ? shArr[0][1] : 1;
    const shColors = ["#2563eb", "#6366f1", "#0ea5e9", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6"];
    const shBox = document.getElementById("sheetChartBars");
    shBox.innerHTML = shArr.map(([k, v], i) => {
      const cls = state.bi.sheet ? (state.bi.sheet === k ? "bi-selected" : "bi-dimmed") : "";
      return `
        <div class="hbar-item bi-clickable ${cls}" data-bi-sheet="${esc(k)}">
          <div class="hbar-lbl" title="${esc(k)}">${esc(k)}</div>
          <div class="hbar-track"><div class="hbar-fill" style="width:${(v / shMax) * 100}%;background:${shColors[i % shColors.length]}"></div></div>
          <div class="hbar-val">${v}</div>
        </div>
      `;
    }).join("") || `<div style="color:var(--text-muted);font-size:13px;">${t("emptyTable")}</div>`;
    shBox.querySelectorAll("[data-bi-sheet]").forEach((el) => el.addEventListener("click", () => toggleBi("sheet", el.dataset.biSheet)));

    // 4. VISUAL 3: SUBTYPE / OS TOGGLEABLE BAR CHART
    document.getElementById("btnModeSubType").classList.toggle("active", state.subOsMode === "subType");
    document.getElementById("btnModeOS").classList.toggle("active", state.subOsMode === "os");
    const modeKey = state.subOsMode;
    const soScope = filterEnrichedByBi(allEnriched, modeKey);
    const soMap = {};
    soScope.forEach((a) => {
      const k = modeKey === "subType" ? getSubType(a) : normOS(a.os);
      if (k) soMap[k] = (soMap[k] || 0) + 1;
    });
    const soArr = Object.entries(soMap).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const soMax = soArr.length ? soArr[0][1] : 1;
    const soBox = document.getElementById("subOsChartBars");
    soBox.innerHTML = soArr.map(([k, v]) => {
      const cls = state.bi[modeKey] ? (state.bi[modeKey] === k ? "bi-selected" : "bi-dimmed") : "";
      const barColor = k.includes("Legacy") ? "#ef4444" : (modeKey === "os" ? "#0ea5e9" : "#6366f1");
      return `
        <div class="hbar-item bi-clickable ${cls}" data-bi-so="${esc(k)}">
          <div class="hbar-lbl" title="${esc(k)}">${esc(k)}</div>
          <div class="hbar-track"><div class="hbar-fill" style="width:${(v / soMax) * 100}%;background:${barColor}"></div></div>
          <div class="hbar-val">${v}</div>
        </div>
      `;
    }).join("") || `<div style="color:var(--text-muted);font-size:13px;">${t("emptyTable")}</div>`;
    soBox.querySelectorAll("[data-bi-so]").forEach((el) => el.addEventListener("click", () => toggleBi(modeKey, el.dataset.biSo)));

    // 5. VISUAL 4: TOP 10 DEPARTMENTS STACKED BAR CHART
    const deptScope = filterEnrichedByBi(allEnriched, "dept");
    const dMap = {};
    deptScope.forEach((a) => {
      const k = a.department || "Unassigned";
      if (!dMap[k]) dMap[k] = { dept: k, total: 0, lt3: 0, "3to5": 0, gt5: 0 };
      dMap[k].total++;
      if (dMap[k][a.ageTier] !== undefined) dMap[k][a.ageTier]++;
    });
    const topDepts = Object.values(dMap).sort((a, b) => b.total - a.total).slice(0, 10);
    const maxD = topDepts.length ? topDepts[0].total : 1;
    const deptBox = document.getElementById("deptBars");
    deptBox.innerHTML = topDepts.map((d) => {
      const cls = state.bi.dept ? (state.bi.dept === d.dept ? "bi-selected" : "bi-dimmed") : "";
      return `
        <div class="dept-item bi-clickable ${cls}" data-bi-dept="${esc(d.dept)}">
          <div class="dept-name" title="${esc(d.dept)}">${esc(d.dept)}</div>
          <div class="bar-bg" title="<3Y: ${d.lt3} | 3-5Y: ${d["3to5"]} | >5Y: ${d.gt5}">
            <div class="bar-fill" style="width:${(d.lt3 / maxD) * 100}%;background:var(--green)"></div>
            <div class="bar-fill" style="width:${(d["3to5"] / maxD) * 100}%;background:var(--amber)"></div>
            <div class="bar-fill" style="width:${(d.gt5 / maxD) * 100}%;background:var(--red)"></div>
          </div>
          <div class="dept-val">${d.total}</div>
        </div>
      `;
    }).join("") || `<div style="color:var(--text-muted);font-size:13px;">${t("emptyTable")}</div>`;
    deptBox.querySelectorAll("[data-bi-dept]").forEach((el) => el.addEventListener("click", () => toggleBi("dept", el.dataset.biDept)));

    // 6. VISUAL 5: TOP 10 LOCATIONS / BUILDINGS BAR CHART
    const locScope = filterEnrichedByBi(allEnriched, "loc");
    const lMap = {};
    locScope.forEach((a) => { const k = a.location || "Unassigned"; lMap[k] = (lMap[k] || 0) + 1; });
    const lArr = Object.entries(lMap).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const lMax = lArr.length ? lArr[0][1] : 1;
    const locBox = document.getElementById("locChartBars");
    locBox.innerHTML = lArr.map(([k, v]) => {
      const cls = state.bi.loc ? (state.bi.loc === k ? "bi-selected" : "bi-dimmed") : "";
      return `
        <div class="hbar-item bi-clickable ${cls}" data-bi-loc="${esc(k)}">
          <div class="hbar-lbl" title="${esc(k)}">${esc(k)}</div>
          <div class="hbar-track"><div class="hbar-fill" style="width:${(v / lMax) * 100}%;background:#10b981"></div></div>
          <div class="hbar-val">${v}</div>
        </div>
      `;
    }).join("") || `<div style="color:var(--text-muted);font-size:13px;">${t("emptyTable")}</div>`;
    locBox.querySelectorAll("[data-bi-loc]").forEach((el) => el.addEventListener("click", () => toggleBi("loc", el.dataset.biLoc)));

    // 7. VISUAL 6: START YEAR DEPLOYMENT TREND COLUMN CHART
    const yrScope = filterEnrichedByBi(allEnriched, "year");
    const yMap = {};
    yrScope.forEach((a) => {
      const y = getStartYear(a.startDate);
      if (y && Number(y) >= 2012) yMap[y] = (yMap[y] || 0) + 1;
    });
    const yArr = Object.entries(yMap).sort((a, b) => a[0].localeCompare(b[0]));
    const yMax = yArr.length ? Math.max(...yArr.map((x) => x[1])) : 1;
    const yrBox = document.getElementById("yearColChart");
    yrBox.innerHTML = yArr.map(([y, v]) => {
      const cls = state.bi.year ? (state.bi.year === y ? "bi-selected" : "bi-dimmed") : "";
      const hPct = Math.max(4, Math.round((v / yMax) * 100));
      return `
        <div class="col-bar-item bi-clickable ${cls}" data-bi-year="${y}" title="${y}: ${v}">
          <div class="col-bar-num">${v}</div>
          <div class="col-bar-rect" style="height:${hPct}%"></div>
          <div class="col-bar-lbl">${y}</div>
        </div>
      `;
    }).join("") || `<div style="color:var(--text-muted);font-size:13px;">${t("emptyTable")}</div>`;
    yrBox.querySelectorAll("[data-bi-year]").forEach((el) => el.addEventListener("click", () => toggleBi("year", el.dataset.biYear)));

    // 8. INTERACTIVE SHEET SUMMARY TABLE (Cross-Filters Dashboard!)
    const tbody = document.getElementById("sheetSummaryBody");
    const tot = { total: 0, Active: 0, Inactive: 0, "Cut Off": 0, lt3: 0, "3to5": 0, gt5: 0 };
    tbody.innerHTML = stats.sheetBreakdown.map((s) => {
      Object.keys(tot).forEach((k) => (tot[k] += s[k] || 0));
      const sel = state.bi.sheet === s.sheet ? "bi-selected" : "";
      return `
        <tr class="clickable ${sel}" data-sheet-bi="${esc(s.sheet)}">
          <td><strong style="color:var(--brand)">${esc(s.sheet)}</strong></td>
          <td class="mono"><strong>${s.total}</strong></td>
          <td class="mono">${s.Active}</td>
          <td class="mono">${s.Inactive}</td>
          <td class="mono">${s["Cut Off"]}</td>
          <td class="mono">${s.lt3}</td>
          <td class="mono">${s["3to5"]}</td>
          <td class="mono"><strong style="color:var(--red)">${s.gt5}</strong></td>
        </tr>
      `;
    }).join("") + `
      <tr style="background:var(--surface-subtle);font-weight:700;">
        <td>TOTAL</td>
        <td class="mono">${tot.total}</td>
        <td class="mono">${tot.Active}</td>
        <td class="mono">${tot.Inactive}</td>
        <td class="mono">${tot["Cut Off"]}</td>
        <td class="mono">${tot.lt3}</td>
        <td class="mono">${tot["3to5"]}</td>
        <td class="mono" style="color:var(--red)">${tot.gt5}</td>
      </tr>
    `;
    tbody.querySelectorAll("[data-sheet-bi]").forEach((tr) => tr.addEventListener("click", () => toggleBi("sheet", tr.dataset.sheetBi)));
  };

  // =========================================================================
  // 4. RENDER ALL DEVICES DIRECTORY + FILTERS + PAGINATION
  // =========================================================================
  const getFilteredDevices = () => {
    const q = state.searchQuery.trim().toLowerCase();
    return state.assets.map((a) => E.enrichAsset(a)).filter((a) => {
      if (state.filterSheet && (a.sheet || a.type) !== state.filterSheet) return false;
      if (state.filterSubType && getSubType(a) !== state.filterSubType) return false;
      if (state.filterDept && a.department !== state.filterDept) return false;
      if (state.filterStatus && a.status !== state.filterStatus) return false;
      if (state.filterAge && a.ageTier !== state.filterAge) return false;
      if (q) {
        const hay = `${a.sheet} ${a.subType} ${a.subType2} ${a.name} ${a.user} ${a.assetNo} ${a.serial} ${a.department} ${a.location} ${a.apu} ${a.spec} ${a.ip} ${a.remark}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const renderDeviceFilters = () => {
    const sheetCounts = {};
    state.assets.forEach((a) => {
      const s = a.sheet || a.type || "Other";
      sheetCounts[s] = (sheetCounts[s] || 0) + 1;
    });
    const sheets = Object.keys(sheetCounts).sort((a, b) => sheetCounts[b] - sheetCounts[a]);

    const bar = document.getElementById("sheetPillsBar");
    bar.innerHTML =
      `<button type="button" class="sheet-pill ${!state.filterSheet ? "active" : ""}" data-sp="">
        <span>${t("allSheetsLabel")}</span><span class="pill-cnt">${state.assets.length}</span>
      </button>` +
      sheets.map((s) => `
        <button type="button" class="sheet-pill ${state.filterSheet === s ? "active" : ""}" data-sp="${esc(s)}">
          <span>${esc(s)}</span><span class="pill-cnt">${sheetCounts[s]}</span>
        </button>
      `).join("");

    bar.querySelectorAll("[data-sp]").forEach((b) => {
      b.addEventListener("click", () => {
        state.filterSheet = b.dataset.sp;
        state.filterSubType = "";
        state.currentPage = 1;
        renderDeviceFilters();
        renderDevicesTable();
      });
    });

    const scope = state.filterSheet ? state.assets.filter((a) => (a.sheet || a.type) === state.filterSheet) : state.assets;
    const subCounts = {};
    scope.forEach((a) => {
      const st = getSubType(a);
      if (st) subCounts[st] = (subCounts[st] || 0) + 1;
    });
    const subs = Object.keys(subCounts).sort((a, b) => subCounts[b] - subCounts[a]);
    if (state.filterSubType && !subCounts[state.filterSubType]) state.filterSubType = "";
    document.getElementById("filterSubType").innerHTML = `<option value="">${t("allSubTypes")}</option>` +
      subs.map((st) => `<option value="${esc(st)}" ${state.filterSubType === st ? "selected" : ""}>${esc(st)} (${subCounts[st]})</option>`).join("");

    const depts = [...new Set(scope.map((a) => a.department).filter(Boolean))].sort();
    document.getElementById("filterDept").innerHTML = `<option value="">${t("allDepts")}</option>` +
      depts.map((d) => `<option value="${esc(d)}" ${state.filterDept === d ? "selected" : ""}>${esc(d)}</option>`).join("");

    const statuses = ["Active", "Inactive", "Cut Off", "Under Repair", "Pending Return", "Lost / Stolen"];
    document.getElementById("filterStatus").innerHTML = `<option value="">${t("allStatuses")}</option>` +
      statuses.map((s) => `<option value="${s}" ${state.filterStatus === s ? "selected" : ""}>${s}</option>`).join("");

    const ages = [["", t("allAges")], ["lt3", t("ageLt3")], ["3to5", t("age3to5")], ["gt5", t("ageGt5")], ["unknown", t("ageUnknown")]];
    document.getElementById("filterAge").innerHTML = ages.map(([v, l]) => `<option value="${v}" ${state.filterAge === v ? "selected" : ""}>${l}</option>`).join("");
  };

  const renderDevicesTable = () => {
    const filtered = getFilteredDevices();
    const tbody = document.getElementById("devicesTableBody");
    const pager = document.getElementById("paginationBar");

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:38px;color:var(--text-muted);">${t("emptyTable")}</td></tr>`;
      pager.innerHTML = "";
      return;
    }

    const totalPages = state.pageSize === 0 ? 1 : Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    const start = state.pageSize === 0 ? 0 : (state.currentPage - 1) * state.pageSize;
    const rows = state.pageSize === 0 ? filtered : filtered.slice(start, start + state.pageSize);

    tbody.innerHTML = rows.map((a) => `
      <tr class="clickable" data-detail-id="${esc(a.id)}">
        <td><span class="tag tag-blue">${esc(a.sheet || a.type)}</span><div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">${esc(getSubType(a) || "—")}</div></td>
        <td><strong>${esc(a.name)}</strong><div style="font-size:11.5px;color:var(--text-muted)">${esc(a.spec || a.ip || "")}</div></td>
        <td class="mono">${esc(a.assetNo || "—")}<div style="font-size:11px;color:var(--text-muted)">${esc(a.serial || "—")}</div></td>
        <td><strong>${a.user ? esc(a.user) : '<span style="color:var(--text-muted)">—</span>'}</strong></td>
        <td><strong>${esc(a.department || "—")}</strong><div style="font-size:11.5px;color:var(--text-muted)">${esc(a.location || "—")}</div></td>
        <td class="mono">${esc(a.startDate || "—")}</td>
        <td class="mono">${esc(E.formatAgeHuman(a.ageMonths, state.lang))}</td>
        <td>${ageTag(a.ageTier)}</td>
        <td>${statusTag(a.status)}</td>
      </tr>
    `).join("");

    tbody.querySelectorAll("[data-detail-id]").forEach((tr) => {
      tr.addEventListener("click", () => openDrawer(tr.dataset.detailId));
    });

    pager.innerHTML = `
      <div>${state.lang === "th" ? `แสดง ${start + 1}–${start + rows.length} จากทั้งหมด <strong>${filtered.length}</strong> รายการ` : `Showing ${start + 1}–${start + rows.length} of <strong>${filtered.length}</strong> items`}</div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <select class="f-select" data-page-size style="min-width:105px;padding:5px 8px;font-size:12px;">
          <option value="50" ${state.pageSize === 50 ? "selected" : ""}>50 / page</option>
          <option value="100" ${state.pageSize === 100 ? "selected" : ""}>100 / page</option>
          <option value="250" ${state.pageSize === 250 ? "selected" : ""}>250 / page</option>
          <option value="0" ${state.pageSize === 0 ? "selected" : ""}>All (${filtered.length})</option>
        </select>
        <button type="button" class="btn btn-sm" data-prev ${state.currentPage <= 1 ? "disabled" : ""}>◀</button>
        <span class="mono" style="font-weight:700;">${state.currentPage} / ${totalPages}</span>
        <button type="button" class="btn btn-sm" data-next ${state.currentPage >= totalPages ? "disabled" : ""}>▶</button>
      </div>
    `;
    pager.querySelector("[data-page-size]").addEventListener("change", (e) => { state.pageSize = Number(e.target.value); state.currentPage = 1; renderDevicesTable(); });
    pager.querySelector("[data-prev]").addEventListener("click", () => { if (state.currentPage > 1) { state.currentPage--; renderDevicesTable(); } });
    pager.querySelector("[data-next]").addEventListener("click", () => { if (state.currentPage < totalPages) { state.currentPage++; renderDevicesTable(); } });
  };

  // =========================================================================
  // 5. REPLACEMENT PLANNER VIEW
  // =========================================================================
  const getReplacementList = (stats) => {
    if (state.replaceTab === "3to5") return stats.upcoming3to5;
    if (state.replaceTab === "legacyOs") return stats.enriched.filter((a) => a.status === "Active" && a.legacyOS).sort((a, b) => (b.ageMonths || 0) - (a.ageMonths || 0));
    return stats.replacementPriority;
  };

  const renderReplacement = (stats) => {
    const legacyCount = stats.enriched.filter((a) => a.status === "Active" && a.legacyOS).length;
    const tabs = [
      { id: "gt5", label: t("repTabGt5"), count: stats.replacementPriority.length },
      { id: "3to5", label: t("repTab3to5"), count: stats.upcoming3to5.length },
      { id: "legacyOs", label: t("repTabOs"), count: legacyCount }
    ];
    const bar = document.getElementById("replacePillsBar");
    bar.innerHTML = tabs.map((tb) => `
      <button type="button" class="sheet-pill ${state.replaceTab === tb.id ? "active" : ""}" data-rt="${tb.id}">
        <span>${tb.label}</span><span class="pill-cnt">${tb.count}</span>
      </button>
    `).join("");
    bar.querySelectorAll("[data-rt]").forEach((b) => {
      b.addEventListener("click", () => { state.replaceTab = b.dataset.rt; renderReplacement(stats); });
    });

    const list = getReplacementList(stats);
    const tbody = document.getElementById("replacementTableBody");
    tbody.innerHTML = list.length ? list.map((a) => `
      <tr class="clickable" data-detail-id="${esc(a.id)}">
        <td><span class="tag tag-blue">${esc(a.sheet)}</span><div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${esc(getSubType(a))}</div></td>
        <td><strong>${esc(a.name)}</strong></td>
        <td><strong>${esc(a.user || "—")}</strong></td>
        <td>${esc(a.department || "—")}<div style="font-size:11.5px;color:var(--text-muted)">${esc(a.location || "—")}</div></td>
        <td>${esc(a.os || "—")} ${a.legacyOS ? `<span class="tag tag-red" style="padding:1px 6px;font-size:10.5px;">Legacy</span>` : ""}<div style="font-size:11.5px;color:var(--text-muted)">${esc(a.spec || "")}</div></td>
        <td class="mono">${esc(a.startDate || "—")}</td>
        <td>${ageTag(a.ageTier)}<div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${esc(E.formatAgeHuman(a.ageMonths, state.lang))}</div></td>
        <td class="mono">${esc(a.assetNo || "—")}<div style="font-size:11px;color:var(--text-muted)">${esc(a.serial || "—")}</div></td>
      </tr>
    `).join("") : `<tr><td colspan="8" style="text-align:center;padding:36px;color:var(--text-muted);">${t("emptyTable")}</td></tr>`;

    tbody.querySelectorAll("[data-detail-id]").forEach((tr) => {
      tr.addEventListener("click", () => openDrawer(tr.dataset.detailId));
    });
  };

  // =========================================================================
  // 6. SLIDE-OVER DETAIL DRAWER
  // =========================================================================
  const openDrawer = (id) => {
    const raw = state.assets.find((a) => a.id === id);
    if (!raw) return;
    const a = E.enrichAsset(raw);
    document.getElementById("drawerTitle").textContent = a.name;
    document.getElementById("drawerSub").textContent = `${a.sheet} • ${getSubType(a) || a.type}`;
    document.getElementById("drawerAgeText").textContent = E.formatAgeHuman(a.ageMonths, state.lang);
    document.getElementById("drawerAgeBadge").innerHTML = ageTag(a.ageTier);

    const th = state.lang === "th";
    const fields = [
      [th ? "สถานะ" : "Status", statusTag(a.status), true],
      [th ? "ผู้ใช้งานปัจจุบัน" : "Current User", esc(a.user || "—"), false],
      [th ? "รหัสทรัพย์สิน (Asset No.)" : "Asset No.", `<span class="mono">${esc(a.assetNo || "—")}</span>`, true],
      [th ? "ซีเรียล (S/N)" : "Serial (S/N)", `<span class="mono">${esc(a.serial || "—")}</span>`, true],
      [th ? "แผนก" : "Department", esc(a.department || "—"), false],
      [th ? "สถานที่ / อาคาร" : "Location", esc(a.location || "—"), false],
      ["APU / Section", esc([a.apu, a.section].filter(Boolean).join(" / ") || "—"), false],
      ["IP Address", `<span class="mono">${esc(a.ip || "—")}</span>`, true],
      [th ? "วันเริ่มใช้งาน" : "Start Date", `<span class="mono">${esc(a.startDate || "—")}</span>`, true],
      [th ? "วันเลิกใช้งาน" : "End Date", `<span class="mono">${esc(a.endDate || "—")}</span>`, true],
      [th ? "ระบบปฏิบัติการ (OS)" : "OS", `${esc(a.os || "—")} ${a.legacyOS ? '<span class="tag tag-red">Legacy OS</span>' : ""}`, true, true],
      [th ? "รุ่น / สเปก" : "Model / Specification", esc(a.spec || "—"), false, true],
      [th ? "วัตถุประสงค์การใช้งาน" : "Purpose", esc(a.purpose || "—"), false, true],
      [th ? "หมายเหตุ (Remark)" : "Remark", esc(a.remark || "—"), false, true],
      [th ? "บันทึกเพิ่มเติม (Note)" : "Note", esc(a.note || "—"), false, true]
    ];

    document.getElementById("drawerDetailsGrid").innerHTML = fields.map(([lbl, val, isHtml, full]) => `
      <div class="detail-item ${full ? "full" : ""}">
        <span class="detail-label">${lbl}</span>
        <span class="detail-val">${isHtml ? val : val}</span>
      </div>
    `).join("");

    const drawerEl = document.getElementById("detailDrawer");
    drawerEl.removeAttribute("inert");
    drawerEl.setAttribute("aria-hidden", "false");
    document.getElementById("drawerBackdrop").classList.add("open");
    drawerEl.classList.add("open");
  };

  const closeDrawer = () => {
    const drawerEl = document.getElementById("detailDrawer");
    document.getElementById("drawerBackdrop").classList.remove("open");
    drawerEl.classList.remove("open");
    drawerEl.setAttribute("aria-hidden", "true");
    drawerEl.setAttribute("inert", "");
  };

  // =========================================================================
  // 7. CSV EXPORT & NAVIGATION
  // =========================================================================
  const exportCsv = (filename, rowsList) => {
    const headers = ["Sheet", "SubType", "Name", "Asset No.", "Serial", "User", "APU", "Department", "Location", "OS", "Model", "Start Date", "End Date", "Age (Months)", "Age Tier", "Status", "Remark"];
    const eCsv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [headers.map(eCsv).join(",")];
    rowsList.forEach((a) => {
      const en = a.ageTier ? a : E.enrichAsset(a);
      lines.push([en.sheet, getSubType(en), en.name, en.assetNo, en.serial, en.user, en.apu, en.department, en.location, en.os, en.spec, en.startDate, en.endDate, en.ageMonths ?? "", en.ageTier, en.status, en.remark].map(eCsv).join(","));
    });
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = filename; link.click();
    URL.revokeObjectURL(url);
    toast(t("toastExported"), "ok");
  };

  const switchView = (name) => {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${name}`).classList.add("active");
    document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  };

  const goToDevices = (opts = {}) => {
    state.filterSheet = opts.sheet || "";
    state.filterSubType = "";
    state.filterDept = opts.dept || "";
    state.filterStatus = opts.status || "";
    state.filterAge = opts.age || "";
    state.currentPage = 1;
    switchView("devices");
    renderDeviceFilters();
    renderDevicesTable();
  };

  const goToReplacement = (tabId) => {
    state.replaceTab = tabId || "gt5";
    switchView("replacement");
    renderReplacement(E.computeDashboardStats(state.assets));
  };

  const applyTheme = () => {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("btnThemeToggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
  };

  const applyTranslations = () => {
    applyTheme();
    document.documentElement.lang = state.lang;
    document.title = state.lang === "th"
      ? "IT Asset Hub | แดชบอร์ดติดตามอุปกรณ์ไอที"
      : "IT Asset Hub | Enterprise IT Lifecycle Dashboard";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.getAttribute("data-i18n-placeholder")); });
    document.getElementById("btnLangTH").classList.toggle("active", state.lang === "th");
    document.getElementById("btnLangEN").classList.toggle("active", state.lang === "en");
    renderAll();
  };

  const renderAll = () => {
    const stats = E.computeDashboardStats(state.assets);
    renderOverview();
    renderDeviceFilters();
    renderDevicesTable();
    renderReplacement(stats);
  };

  // =========================================================================
  // 8. EVENT LISTENERS
  // =========================================================================
  document.querySelectorAll(".nav-tab").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  document.getElementById("btnLangTH").addEventListener("click", () => { state.lang = "th"; localStorage.setItem("it_hub_lang_v3", "th"); applyTranslations(); });
  document.getElementById("btnLangEN").addEventListener("click", () => { state.lang = "en"; localStorage.setItem("it_hub_lang_v3", "en"); applyTranslations(); });
  document.getElementById("btnThemeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("it_hub_theme_v3", state.theme);
    applyTheme();
  });

  document.getElementById("btnRefreshLive").addEventListener("click", async () => {
    const ok = await fetchLiveWorkbook(true);
    if (!ok) {
      toast(state.lang === "th" ? "โหมดเว็บคลาวด์ — กด 📂 เปิดไฟล์ หรือลากไฟล์ .xlsx มาวางเพื่อโหลดข้อมูลล่าสุด" : "Cloud mode — click 📂 Open File or drag & drop your .xlsx file", "ok");
    }
  });
  document.getElementById("btnUploadAlt").addEventListener("click", () => document.getElementById("excelFileInput").click());
  document.getElementById("excelFileInput").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (parseWorkbookBuffer(ev.target.result, f.name)) toast(`${t("toastRefreshed")} (${f.name})`, "ok");
    };
    reader.readAsArrayBuffer(f);
    e.target.value = "";
  });

  // Global Drag & Drop .xlsx support (ideal for Vercel Cloud deployment)
  document.addEventListener("dragover", (e) => e.preventDefault());
  document.addEventListener("drop", (e) => {
    e.preventDefault();
    const f = e.dataTransfer?.files?.[0];
    if (f && /\.xlsx?$/i.test(f.name)) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (parseWorkbookBuffer(ev.target.result, f.name)) toast(`${t("toastRefreshed")} (${f.name})`, "ok");
      };
      reader.readAsArrayBuffer(f);
    }
  });

  document.getElementById("searchInput").addEventListener("input", (e) => { state.searchQuery = e.target.value; state.currentPage = 1; renderDevicesTable(); });
  document.getElementById("filterSubType").addEventListener("change", (e) => { state.filterSubType = e.target.value; state.currentPage = 1; renderDevicesTable(); });
  document.getElementById("filterDept").addEventListener("change", (e) => { state.filterDept = e.target.value; state.currentPage = 1; renderDevicesTable(); });
  document.getElementById("filterStatus").addEventListener("change", (e) => { state.filterStatus = e.target.value; state.currentPage = 1; renderDevicesTable(); });
  document.getElementById("filterAge").addEventListener("change", (e) => { state.filterAge = e.target.value; state.currentPage = 1; renderDevicesTable(); });
  document.getElementById("btnResetFilters").addEventListener("click", () => {
    state.searchQuery = ""; state.filterSheet = ""; state.filterSubType = ""; state.filterDept = ""; state.filterStatus = ""; state.filterAge = ""; state.currentPage = 1;
    document.getElementById("searchInput").value = "";
    renderDeviceFilters(); renderDevicesTable();
  });

  document.getElementById("btnClearBiFilters").addEventListener("click", clearBiFilters);
  document.getElementById("btnViewFilteredInTable").addEventListener("click", () => {
    goToDevices({
      sheet: state.bi.sheet,
      dept: state.bi.dept === "Unassigned" ? "" : state.bi.dept,
      status: state.bi.status,
      age: state.bi.age
    });
    if (state.bi.subType) {
      state.filterSubType = state.bi.subType;
      renderDeviceFilters();
      renderDevicesTable();
    }
  });
  document.getElementById("btnModeSubType").addEventListener("click", () => { state.subOsMode = "subType"; renderOverview(); });
  document.getElementById("btnModeOS").addEventListener("click", () => { state.subOsMode = "os"; renderOverview(); });

  document.getElementById("btnExportSummary").addEventListener("click", () => exportCsv(`IT_Assets_Filtered_Dashboard_${E.formatISODate(new Date())}.csv`, filterEnrichedByBi(state.assets.map((a) => E.enrichAsset(a)))));
  document.getElementById("btnExportFiltered").addEventListener("click", () => exportCsv(`IT_Assets_Filtered_${E.formatISODate(new Date())}.csv`, getFilteredDevices()));
  document.getElementById("btnExportReplacement").addEventListener("click", () => exportCsv(`IT_Replacement_${state.replaceTab}_${E.formatISODate(new Date())}.csv`, getReplacementList(E.computeDashboardStats(state.assets))));

  document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  // Vercel Cloud Passcode Login / Lock handlers
  document.getElementById("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("authPasscodeInput");
    const errEl = document.getElementById("authErrorMsg");
    const btn = document.getElementById("btnAuthSubmit");
    const passcode = (input.value || "").trim();
    if (!passcode) return;
    btn.disabled = true;
    errEl.style.display = "none";
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ passcode })
      });
      if (!res.ok) {
        errEl.textContent = t("authWrong");
        errEl.style.display = "block";
        input.select();
        return;
      }
      input.value = "";
      closeAuthOverlay();
      const ok = await fetchLiveWorkbook(true);
      if (!ok) toast(t("cloudNoFile"), "err");
    } catch {
      errEl.textContent = t("authWrong");
      errEl.style.display = "block";
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("btnAuthDemo").addEventListener("click", () => {
    closeAuthOverlay();
  });

  document.getElementById("btnLockSession").addEventListener("click", async () => {
    try {
      await fetch("/api/auth", { method: "DELETE", credentials: "same-origin" });
    } catch { /* ignore */ }
    state.assets = window.INITIAL_ASSETS || [];
    state.sourceName = "Sample Data";
    state.lastRefreshed = "";
    renderAll();
    toast(t("authLocked"), "ok");
    openAuthOverlay();
  });

  // Init
  applyTranslations();
  fetchLiveWorkbook(false);
})();
