export type FlashType = "success" | "danger" | "warning" | "info";

const KEY = "admin_flash_message_v1";

export function setFlash(type: FlashType, message: string) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEY, JSON.stringify({ type, message, ts: Date.now() }));
}

export function getFlash(): { type: FlashType; message: string } | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearFlash() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(KEY);
}
