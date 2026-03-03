// lib/site.ts
import { prisma } from "@/lib/db";

export async function getSiteSetting() {
  // latest setting row
  return prisma.siteSetting.findFirst({ orderBy: { updatedAt: "desc" } });
}

export async function getPageById(id: number) {
  return prisma.page.findUnique({ where: { id } });
}

// Convert stored path => /files/<relative>
// Handles: "storage/...", "/storage/...", "/books/pdfs/...", "books/pdfs/..."
export function toFilesUrl(storedPath: string) {
  if (!storedPath) return "";
  let p = storedPath.replaceAll("\\", "/").trim();
  if (p.startsWith("/")) p = p.slice(1);
  if (p.startsWith("storage/")) p = p.slice("storage/".length);
  return `/files/${p}`;
}
