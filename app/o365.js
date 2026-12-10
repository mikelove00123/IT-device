// Microsoft 365 (O365) MSAL + Microsoft Graph API Connector
// + Chrome/Edge Direct Local / OneDrive-Synced File Auto-Save Connector

(function (root) {
  const GRAPH_BASE = "https://graph.microsoft.com/v1.0";
  const SCOPES = ["User.Read", "Files.ReadWrite.All", "Sites.ReadWrite.All"];

  let msalInstance = null;
  let activeAccount = null;
  let linkedGraphFile = null; // { driveId, itemId, name, webUrl }
  let localFileHandle = null; // FileSystemFileHandle for Direct OneDrive/Local Auto-Save

  function getStoredO365Config() {
    return {
      clientId: localStorage.getItem("o365_client_id") || "",
      tenantId: localStorage.getItem("o365_tenant_id") || "common",
      fileName: localStorage.getItem("o365_file_name") || "IT Devices Information.xlsx"
    };
  }

  function saveO365Config({ clientId, tenantId, fileName }) {
    localStorage.setItem("o365_client_id", (clientId || "").trim());
    localStorage.setItem("o365_tenant_id", (tenantId || "common").trim());
    localStorage.setItem("o365_file_name", (fileName || "IT Devices Information.xlsx").trim());
    msalInstance = null; // force re-init with new config
  }

  async function initMsal() {
    if (typeof msal === "undefined") {
      throw new Error("MSAL.js library not loaded. Please ensure internet access.");
    }
    const cfg = getStoredO365Config();
    if (!cfg.clientId) {
      throw new Error("MISSING_CLIENT_ID");
    }
    if (!msalInstance) {
      msalInstance = new msal.PublicClientApplication({
        auth: {
          clientId: cfg.clientId,
          authority: `https://login.microsoftonline.com/${cfg.tenantId || "common"}`,
          redirectUri: window.location.origin + window.location.pathname
        },
        cache: {
          cacheLocation: "localStorage",
          storeAuthStateInCookie: false
        }
      });
      if (typeof msalInstance.initialize === "function") {
        await msalInstance.initialize();
      }
    }
    const accounts = msalInstance.getAllAccounts();
    if (accounts.length > 0) {
      activeAccount = accounts[0];
    }
    return msalInstance;
  }

  async function signInO365() {
    const app = await initMsal();
    const res = await app.loginPopup({ scopes: SCOPES, prompt: "select_account" });
    activeAccount = res.account;
    return activeAccount;
  }

  async function signOutO365() {
    if (msalInstance && activeAccount) {
      await msalInstance.logoutPopup({ account: activeAccount });
    }
    activeAccount = null;
    linkedGraphFile = null;
  }

  async function getAccessToken() {
    const app = await initMsal();
    if (!activeAccount) {
      const accounts = app.getAllAccounts();
      if (!accounts.length) throw new Error("NOT_SIGNED_IN");
      activeAccount = accounts[0];
    }
    try {
      const res = await app.acquireTokenSilent({ scopes: SCOPES, account: activeAccount });
      return res.accessToken;
    } catch {
      const res = await app.acquireTokenPopup({ scopes: SCOPES, account: activeAccount });
      return res.accessToken;
    }
  }

  async function graphFetch(path, options = {}) {
    const token = await getAccessToken();
    const headers = { Authorization: `Bearer ${token}`, ...(options.headers || {}) };
    const url = path.startsWith("http") ? path : `${GRAPH_BASE}${path}`;
    const res = await fetch(url, { ...options, headers });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Graph API ${res.status}: ${txt.slice(0, 200)}`);
    }
    return res;
  }

  // Search for IT Devices Information.xlsx across OneDrive & Shared/SharePoint libraries
  async function searchO365ExcelFiles(queryName) {
    const q = encodeURIComponent(queryName || "IT Devices Information.xlsx");
    const results = [];

    // 1. Search user's OneDrive & shared items
    try {
      const r1 = await graphFetch(`/me/drive/root/search(q='${q}')?$top=10`);
      const d1 = await r1.json();
      (d1.value || []).forEach((it) => {
        if (it.file && it.name.toLowerCase().endsWith(".xlsx")) {
          results.push({
            driveId: it.parentReference?.driveId,
            itemId: it.id,
            name: it.name,
            webUrl: it.webUrl,
            lastModified: it.lastModifiedDateTime,
            source: "OneDrive / Shared"
          });
        }
      });
    } catch (e) {
      console.warn("OneDrive search fallback:", e.message);
    }

    // 2. Search Microsoft 365 SharePoint Sites via Search API
    try {
      const r2 = await graphFetch("/search/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requests: [{
            entityTypes: ["driveItem"],
            query: { queryString: `${queryName || "IT Devices Information.xlsx"} filetype:xlsx` },
            from: 0,
            size: 10
          }]
        })
      });
      const d2 = await r2.json();
      const hits = d2.value?.[0]?.hitsContainers?.[0]?.hits || [];
      hits.forEach((h) => {
        const res = h.resource;
        if (res && res.id && res.parentReference?.driveId) {
          if (!results.some((x) => x.itemId === res.id)) {
            results.push({
              driveId: res.parentReference.driveId,
              itemId: res.id,
              name: res.name,
              webUrl: res.webUrl,
              lastModified: res.lastModifiedDateTime,
              source: "SharePoint Site"
            });
          }
        }
      });
    } catch (e) {
      console.warn("SharePoint search fallback:", e.message);
    }

    return results;
  }

  // Resolve a pasted SharePoint / OneDrive sharing link directly into a driveItem
  async function resolveSharePointUrl(shareUrl) {
    const b64 = btoa(unescape(encodeURIComponent(shareUrl.trim())))
      .replace(/=+$/, "")
      .replace(/\//g, "_")
      .replace(/\+/g, "-");
    const r = await graphFetch(`/shares/u!${b64}/driveItem`);
    const it = await r.json();
    return {
      driveId: it.parentReference?.driveId,
      itemId: it.id,
      name: it.name,
      webUrl: it.webUrl,
      lastModified: it.lastModifiedDateTime,
      source: "SharePoint URL"
    };
  }

  async function downloadO365Workbook(fileRef) {
    linkedGraphFile = fileRef;
    const r = await graphFetch(`/drives/${fileRef.driveId}/items/${fileRef.itemId}/content`);
    return await r.arrayBuffer();
  }

  async function uploadO365Workbook(arrayBuffer) {
    if (!linkedGraphFile) throw new Error("NO_LINKED_O365_FILE");
    const r = await graphFetch(
      `/drives/${linkedGraphFile.driveId}/items/${linkedGraphFile.itemId}/content`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        },
        body: arrayBuffer
      }
    );
    return await r.json();
  }

  // =========================================================================
  // DIRECT LOCAL / ONEDRIVE-SYNCED FILE AUTO-SAVE (Chrome/Edge File System Access API)
  // =========================================================================
  function supportsLocalAutoSave() {
    return typeof window !== "undefined" && typeof window.showOpenFilePicker === "function";
  }

  async function pickLocalAutoSaveFile() {
    if (!supportsLocalAutoSave()) {
      throw new Error("BROWSER_UNSUPPORTED");
    }
    const [handle] = await window.showOpenFilePicker({
      multiple: false,
      types: [{
        description: "Excel Workbook",
        accept: { "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"] }
      }]
    });
    localFileHandle = handle;
    const file = await handle.getFile();
    const buffer = await file.arrayBuffer();
    return { name: file.name, buffer };
  }

  async function writeLocalAutoSaveFile(arrayBuffer) {
    if (!localFileHandle) throw new Error("NO_LOCAL_HANDLE");
    const perm = await localFileHandle.requestPermission({ mode: "readwrite" });
    if (perm !== "granted") throw new Error("PERMISSION_DENIED");
    const writable = await localFileHandle.createWritable();
    await writable.write(arrayBuffer);
    await writable.close();
    return localFileHandle.name;
  }

  function getConnectionStatus() {
    if (linkedGraphFile && activeAccount) {
      return { mode: "o365", label: `O365 Live: ${linkedGraphFile.name}`, account: activeAccount.username };
    }
    if (localFileHandle) {
      return { mode: "local-live", label: `Auto-Save: ${localFileHandle.name}`, account: null };
    }
    return { mode: "offline", label: null, account: activeAccount ? activeAccount.username : null };
  }

  function disconnectAll() {
    linkedGraphFile = null;
    localFileHandle = null;
  }

  const api = {
    getStoredO365Config,
    saveO365Config,
    signInO365,
    signOutO365,
    searchO365ExcelFiles,
    resolveSharePointUrl,
    downloadO365Workbook,
    uploadO365Workbook,
    supportsLocalAutoSave,
    pickLocalAutoSaveFile,
    writeLocalAutoSaveFile,
    getConnectionStatus,
    disconnectAll
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.O365Connector = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
