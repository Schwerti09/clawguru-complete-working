import crypto from "crypto";

type AccessPayload = {
  sub: string; // stripe customer or session marker
  plan: "daypass" | "pro" | "team";
  exp: number; // unix seconds
};

function b64url(buf: Buffer) {
  return buf.toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function b64urlDecode(s: string) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  const pad = s.length % 4 ? "=".repeat(4 - (s.length % 4)) : "";
  return Buffer.from(s + pad, "base64");
}

function secret() {
  const s = process.env.ACCESS_TOKEN_SECRET;
  if (!s) throw new Error("Missing ACCESS_TOKEN_SECRET");
  return s;
}

export function signAccessToken(payload: AccessPayload) {
  const body = Buffer.from(JSON.stringify(payload), "utf8");
  const mac = crypto.createHmac("sha256", secret()).update(body).digest();
  return `${b64url(body)}.${b64url(mac)}`;
}

export function verifyAccessToken(token: string): AccessPayload | null {
  try {
    const [p, sig] = token.split(".");
    if (!p || !sig) return null;
    const body = b64urlDecode(p);
    const mac = crypto.createHmac("sha256", secret()).update(body).digest();
    if (!crypto.timingSafeEqual(mac, b64urlDecode(sig))) return null;
    const payload = JSON.parse(body.toString("utf8")) as AccessPayload;
    if (!payload?.exp || typeof payload.exp !== "number") return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}
