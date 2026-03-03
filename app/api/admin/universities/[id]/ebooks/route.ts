import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth-guard";
import { PAGE_SIZE, calcSkip, toInt } from "@/lib/pagination";
import { parseMultiValueTextarea, uniqueStrings } from "@/lib/parsers";

function getUniversityId(req: Request) {
  const parts = new URL(req.url).pathname.split("/");
  return Number(parts[parts.indexOf("universities") + 1]);
}

export async function GET(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const uid = getUniversityId(req);
  if (!uid) return NextResponse.json({ message: "Invalid university id" }, { status: 400 });

  const { searchParams } = new URL(req.url);
  const page = toInt(searchParams.get("page"), 1);

  const where = { universityId: uid };

  const [total, rows] = await Promise.all([
    prisma.universityBook.count({ where }),
    prisma.universityBook.findMany({
      where,
      orderBy: { id: "desc" },
      skip: calcSkip(page),
      take: PAGE_SIZE,
      select: { id: true, eisbn: true, createdAt: true },
    }),
  ]);

  const eisbns = rows.map(r => r.eisbn);
  const books = eisbns.length
    ? await prisma.book.findMany({
        where: { eisbn: { in: eisbns } },
        select: { eisbn: true, title: true },
      })
    : [];

  const titleMap = new Map(books.map(b => [b.eisbn, b.title]));

  const rowsWithTitle = rows.map(r => ({
    ...r,
    title: titleMap.get(r.eisbn) || "(Book not found)",
  }));

  return NextResponse.json({ page, pageSize: PAGE_SIZE, total, rows: rowsWithTitle });
}

export async function POST(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const uid = getUniversityId(req);
  if (!uid) return NextResponse.json({ message: "Invalid university id" }, { status: 400 });

  const body = await req.json();
  const eisbns = uniqueStrings(parseMultiValueTextarea(String(body.eisbns || "")));

  if (eisbns.length === 0) {
    return NextResponse.json({ message: "Please enter at least one eISBN" }, { status: 400 });
  }

  // only allow existing books
  const existing = await prisma.book.findMany({
    where: { eisbn: { in: eisbns } },
    select: { eisbn: true },
  });
  const existingSet = new Set(existing.map(b => b.eisbn));

  const created: string[] = [];
  const failed: { eisbn: string; reason: string }[] = [];

  for (const eisbn of eisbns) {
    if (!existingSet.has(eisbn)) {
      failed.push({ eisbn, reason: "Book not found" });
      continue;
    }

    try {
      await prisma.universityBook.create({
        data: { universityId: uid, eisbn },
      });
      created.push(eisbn);
    } catch (e: any) {
      if (e?.code === "P2002") failed.push({ eisbn, reason: "Already assigned to this university" });
      else failed.push({ eisbn, reason: "Failed" });
    }
  }

  return NextResponse.json({ created, failed });
}
