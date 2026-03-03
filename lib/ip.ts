// lib/ip.ts
import { headers } from "next/headers";

/**
 * Your existing function (kept as-is, but slightly normalized to return "0.0.0.0" instead of "")
 */
export async function getClientIpFromHeaders(): Promise<string> {
  const h = await headers(); // ✅ MUST await in Next 16

  const xff = h.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }

  const xrip = h.get("x-real-ip");
  if (xrip) return xrip.trim();

  return "0.0.0.0";
}

/**
 * Alias used by my code earlier (so you can import either name)
 */
export async function getClientIp(): Promise<string> {
  return getClientIpFromHeaders();
}

/**
 * Normalize IP string (simple + safe)
 */
export function normalizeIp(ip: string): string {
  return (ip || "").trim();
}

/**
 * If you ever want the full forwarded chain (optional helper)
 */
export async function getForwardedForChain(): Promise<string[]> {
  const h = await headers();
  const xff = h.get("x-forwarded-for");
  if (!xff) return [];
  return xff
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
}
