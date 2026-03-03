import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { resolveUniversityContext } from "@/lib/university-access";

export const runtime = "nodejs";

function csvEscape(s: any) {
  const v = (s ?? "").toString();
  if (v.includes(",") || v.includes('"') || v.includes("\n")) {
    return `"${v.replace(/"/g, '""')}"`;
  }
  return v;
}

export async function GET(req: NextRequest) {
  const ctx = await resolveUniversityContext();
  if (!ctx.university) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const q = (url.searchParams.get("q") || "").trim();
  const from = (url.searchParams.get("from") || "").trim();
  const to = (url.searchParams.get("to") || "").trim();

  const dateFilter: any = {};
  if (from) dateFilter.gte = new Date(from + "T00:00:00");
  if (to) dateFilter.lte = new Date(to + "T23:59:59");

  const where: any = { universityId: ctx.university.id };
  if (q) where.ipAddress = { contains: q };
  if (from || to) where.createdAt = dateFilter;

  const rows = await prisma.universityDownload.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 50000, // safety
  });

  const eisbns = Array.from(new Set(rows.map((r) => r.eisbn)));
  const books = await prisma.book.findMany({
    where: { eisbn: { in: eisbns } },
    select: { eisbn: true, title: true },
  });
  const titleMap = new Map(books.map((b) => [b.eisbn, b.title]));

  const header = [
    "Serial",
    "University",
    "eISBN",
    "Book Title",
    "Device",
    "Browser",
    "IP Address",
    "Datetime",
  ];

  const lines = [header.join(",")];

  rows.forEach((r, i) => {
    lines.push(
      [
        i + 1,
        ctx.university!.name,
        r.eisbn,
        titleMap.get(r.eisbn) || "",
        r.deviceType || "",
        r.browserName || "",
        r.ipAddress,
        r.createdAt.toISOString().replace("T", " ").slice(0, 19),
      ].map(csvEscape).join(",")
    );
  });

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ebook-stats-${ctx.university.id}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
