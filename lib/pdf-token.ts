// lib/pdf-token.ts
import crypto from "crypto";

const SECRET = process.env.PDF_TOKEN_SECRET || "";

type Payload = {
  universityId: number;
  eisbn: string;
  mode: "IP" | "LOGIN";
  exp: number; // unix seconds
};

function b64url(input: Buffer | string) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input);
  return buf.toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

export function signPdfToken(data: Omit<Payload, "exp">, ttlSeconds: number) {
  if (!SECRET) throw new Error("PDF_TOKEN_SECRET missing");
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload: Payload = { ...data, exp };
  const body = b64url(JSON.stringify(payload));
  const sig = b64url(crypto.createHmac("sha256", SECRET).update(body).digest());
  return `${body}.${sig}`;
}

export function verifyPdfToken(token: string): Payload | null {
  try {
    if (!SECRET) return null;
    const [body, sig] = (token || "").split(".");
    if (!body || !sig) return null;

    const expected = b64url(crypto.createHmac("sha256", SECRET).update(body).digest());
    if (expected !== sig) return null;

    const payload = JSON.parse(Buffer.from(body.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8")) as Payload;
    if (!payload?.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;

    return payload;
  } catch {
    return null;
  }
}
