import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { prisma } from "@/lib/db";
import { verifyPdfToken } from "@/lib/pdf-token";
import { normalizeIp } from "@/lib/ip";

export const runtime = "nodejs";

const ROOT = path.join(process.cwd(), "storage"); // storage/...

function contentTypeFor(ext: string) {
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".png") return "image/png";
  return "application/octet-stream";
}

function parseUserAgent(ua: string) {
  const u = (ua || "").toLowerCase();

  const deviceType =
    u.includes("mobile") ? "Mobile" :
    u.includes("tablet") ? "Tablet" :
    "Desktop";

  const browserName =
    u.includes("edg/") ? "Edge" :
    u.includes("chrome/") && !u.includes("edg/") ? "Chrome" :
    u.includes("firefox/") ? "Firefox" :
    u.includes("safari/") && !u.includes("chrome/") ? "Safari" :
    "Unknown";

  return { deviceType, browserName };
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: parts } = await ctx.params;

  // Basic safety: prevent ../ traversal
  const rel = parts.join("/");
  const filePath = path.join(ROOT, rel);
  const normalized = path.normalize(filePath);
  if (!normalized.startsWith(ROOT)) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  // ✅ If requesting a book PDF, enforce token-based authorization
  const ext = path.extname(normalized).toLowerCase();
  const isBookPdf = ext === ".pdf" && rel.startsWith("books/pdfs/");

  if (isBookPdf) {
    const token = req.nextUrl.searchParams.get("token") || "";
    const payload = verifyPdfToken(token);
    if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Ensure requested PDF belongs to eisbn (we stored pdfPath in Book; match by ending)
    const book = await prisma.book.findUnique({ where: { eisbn: payload.eisbn } });
    if (!book?.pdfPath) return NextResponse.json({ error: "Book PDF not found" }, { status: 404 });

    // Prevent token reuse for another file
    const requestedRel = rel.replace(/\\/g, "/");
    const storedRel = book.pdfPath.replace(/\\/g, "/").replace(/^storage\//, "");
    if (!requestedRel.endsWith(storedRel) && requestedRel !== storedRel) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Mode rules:
    // - LOGIN: no IP restriction
    // - IP: must still be on registered IP of same university
    const xff = req.headers.get("x-forwarded-for");
    const ip = normalizeIp((xff ? xff.split(",")[0] : req.headers.get("x-real-ip")) || "0.0.0.0");

    if (payload.mode === "IP") {
      const ipRow = await prisma.universityIp.findUnique({ where: { ipAddress: ip } });
      if (!ipRow || ipRow.universityId !== payload.universityId) {
        return NextResponse.json({ error: "IP not allowed" }, { status: 403 });
      }
    }

    // Ensure ebook is assigned to that university
    const assigned = await prisma.universityBook.findUnique({
      where: { universityId_eisbn: { universityId: payload.universityId, eisbn: payload.eisbn } },
    });
    if (!assigned) return NextResponse.json({ error: "Not assigned" }, { status: 403 });

    // ✅ Store stat (pdf opened)
    const ua = req.headers.get("user-agent") || "";
    const { deviceType, browserName } = parseUserAgent(ua);

    await prisma.universityDownload.create({
      data: {
        universityId: payload.universityId,
        eisbn: payload.eisbn,
        ipAddress: ip,
        userAgent: ua,
        deviceType,
        browserName,
      },
    });
  }

  try {
    const data = await fs.readFile(normalized);
    return new NextResponse(data, {
      headers: {
        "Content-Type": contentTypeFor(ext),
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
