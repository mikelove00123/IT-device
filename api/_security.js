const crypto = require("crypto");

const COOKIE_NAME = "it_asset_session";
const BLOB_PATH = "it-devices-latest.enc";
const SESSION_TTL_SEC = 60 * 60 * 12; // 12 hours

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getSigningKey() {
  const seed = [
    process.env.IT_DASHBOARD_PASSCODE || "",
    process.env.IT_SYNC_SECRET || "",
    "it-asset-hub-v2"
  ].join("::");
  return crypto.createHash("sha256").update(seed).digest();
}

function createSessionToken() {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
  const payload = Buffer.from(JSON.stringify({ exp, v: 2 })).toString("base64url");
  const sig = crypto.createHmac("sha256", getSigningKey()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function parseCookies(req) {
  const out = {};
  const raw = (req.headers && req.headers.cookie) || "";
  raw.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  });
  return out;
}

function verifySession(req) {
  const passcode = process.env.IT_DASHBOARD_PASSCODE || "";
  if (!passcode) return true; // Auth disabled if no passcode env var set

  // Allow server-to-server sync secret header as well
  const authHeader = (req.headers && req.headers.authorization) || "";
  if (authHeader.startsWith("Bearer ") && process.env.IT_SYNC_SECRET) {
    if (safeEqual(authHeader.slice(7).trim(), process.env.IT_SYNC_SECRET)) return true;
  }

  const cookies = parseCookies(req);
  const token = cookies[COOKIE_NAME];
  if (!token || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  const expectedSig = crypto.createHmac("sha256", getSigningKey()).update(payload).digest("base64url");
  if (!safeEqual(sig, expectedSig)) return false;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return Boolean(data && data.exp && data.exp > Math.floor(Date.now() / 1000));
  } catch {
    return false;
  }
}

function setSessionCookie(res, token) {
  const isProd = process.env.VERCEL === "1" || process.env.NODE_ENV === "production";
  const attrs = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_SEC}`
  ];
  if (isProd) attrs.push("Secure");
  res.setHeader("Set-Cookie", attrs.join("; "));
}

function clearSessionCookie(res) {
  const isProd = process.env.VERCEL === "1" || process.env.NODE_ENV === "production";
  const attrs = [
    `${COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0"
  ];
  if (isProd) attrs.push("Secure");
  res.setHeader("Set-Cookie", attrs.join("; "));
}

// AES-256-GCM encryption for the stored Excel workbook
function encryptBuffer(plainBuffer) {
  const key = getSigningKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plainBuffer), cipher.final()]);
  const tag = cipher.getAuthTag();
  // Format: [4B magic "ITV2"][12B iv][16B authTag][ciphertext]
  return Buffer.concat([Buffer.from("ITV2", "utf8"), iv, tag, encrypted]);
}

function decryptBuffer(packedBuffer) {
  if (!packedBuffer || packedBuffer.length < 32) {
    throw new Error("Invalid encrypted payload");
  }
  const magic = packedBuffer.subarray(0, 4).toString("utf8");
  if (magic !== "ITV2") {
    throw new Error("Unrecognized payload format");
  }
  const key = getSigningKey();
  const iv = packedBuffer.subarray(4, 16);
  const tag = packedBuffer.subarray(16, 32);
  const ciphertext = packedBuffer.subarray(32);
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}

async function readStreamToBuffer(stream) {
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

async function putEncryptedBlob(plainBuffer) {
  const blobMod = await import("@vercel/blob");
  const encrypted = encryptBuffer(plainBuffer);
  const preferredAccess = process.env.BLOB_ACCESS === "public" ? "public" : "private";
  const fallbackAccess = preferredAccess === "private" ? "public" : "private";

  try {
    return await blobMod.put(BLOB_PATH, encrypted, {
      access: preferredAccess,
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: "application/octet-stream"
    });
  } catch (err) {
    const msg = String(err && err.message || "");
    if (/public|private|access/i.test(msg)) {
      return await blobMod.put(BLOB_PATH, encrypted, {
        access: fallbackAccess,
        allowOverwrite: true,
        addRandomSuffix: false,
        contentType: "application/octet-stream"
      });
    }
    throw err;
  }
}

async function getDecryptedBlob() {
  const blobMod = await import("@vercel/blob");
  const preferredAccess = process.env.BLOB_ACCESS === "public" ? "public" : "private";
  const fallbackAccess = preferredAccess === "private" ? "public" : "private";

  const tryGet = async (access) => {
    const res = await blobMod.get(BLOB_PATH, { access, useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) return null;
    const raw = await readStreamToBuffer(res.stream);
    return {
      buffer: decryptBuffer(raw),
      uploadedAt: res.blob && res.blob.uploadedAt ? res.blob.uploadedAt : null
    };
  };

  try {
    return await tryGet(preferredAccess);
  } catch (err) {
    const msg = String(err && err.message || "");
    if (/public|private|access/i.test(msg)) {
      return await tryGet(fallbackAccess);
    }
    throw err;
  }
}

function readRawBody(req, maxBytes = 5 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    if (Buffer.isBuffer(req.body)) return resolve(req.body);
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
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

module.exports = {
  safeEqual,
  createSessionToken,
  verifySession,
  setSessionCookie,
  clearSessionCookie,
  encryptBuffer,
  decryptBuffer,
  putEncryptedBlob,
  getDecryptedBlob,
  readRawBody
};
