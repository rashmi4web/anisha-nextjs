import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

const ROOT = path.join(process.cwd(), "storage");

function safeStoragePath(storedPath: string) {
  let p = storedPath.replaceAll("\\", "/").trim();
  if (p.startsWith("/")) p = p.slice(1);
  if (p.startsWith("storage/")) p = p.slice("storage/".length);

  const filePath = path.join(ROOT, p);
  const normalized = path.normalize(filePath);
  if (!normalized.startsWith(ROOT)) return null;
  return normalized;
}

function getClientIp(req: NextRequest) {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]?.trim() || "";
  const xrip = req.headers.get("x-real-ip");
  if (xrip) return xrip.trim();
  return "";
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ eisbn: string }> }) {
  const { eisbn } = await ctx.params;
  const ip = getClientIp(req);

  if (!ip) {
    return NextResponse.json({ error: "IP not detected." }, { status: 403 });
  }

  // 1) Check university IP + assignment + access rights
  const uni = await prisma.university.findFirst({
    where: {
      isActive: true,
      accessRights: { in: ["IP_BASED", "BOTH"] },
      ipAddresses: { some: { ipAddress: ip } },
      assignedEbooks: { some: { eisbn } },
    },
    select: { id: true },
  });

  if (!uni) {
    return NextResponse.json({ error: "Access denied." }, { status: 403 });
  }

  // 2) Get book + pdfPath
  const book = await prisma.book.findFirst({
    where: { eisbn, isActive: true },
    select: { pdfPath: true },
  });

  if (!book?.pdfPath) {
    return NextResponse.json({ error: "PDF not found." }, { status: 404 });
  }

  const filePath = safeStoragePath(book.pdfPath);
  if (!filePath) {
    return NextResponse.json({ error: "Invalid file path." }, { status: 400 });
  }

  try {
    const data = await fs.readFile(filePath);

    return new NextResponse(data, {
      headers: {
        "Content-Type": "application/pdf",
        "Cache-Control": "no-store",
        // inline so it opens in iframe; no filename leak
        "Content-Disposition": "inline",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "PDF file missing." }, { status: 404 });
  }
}
