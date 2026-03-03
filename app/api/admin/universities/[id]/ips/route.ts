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
  const q = (searchParams.get("q") || "").trim();
  const page = toInt(searchParams.get("page"), 1);

  const where: any = { universityId: uid };
  if (q) where.ipAddress = { contains: q };

  const [total, rows] = await Promise.all([
    prisma.universityIp.count({ where }),
    prisma.universityIp.findMany({
      where,
      orderBy: { id: "desc" },
      skip: calcSkip(page),
      take: PAGE_SIZE,
      select: { id: true, ipAddress: true, createdAt: true },
    }),
  ]);

  return NextResponse.json({ page, pageSize: PAGE_SIZE, total, rows });
}

export async function POST(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const uid = getUniversityId(req);
  if (!uid) return NextResponse.json({ message: "Invalid university id" }, { status: 400 });

  const body = await req.json();
  const ips = uniqueStrings(parseMultiValueTextarea(String(body.ipAddresses || "")))
    .map(ip => ip.replace(/\s+/g, ""));

  if (ips.length === 0) {
    return NextResponse.json({ message: "Please enter at least one IP address" }, { status: 400 });
  }

  const created: string[] = [];
  const failed: { ip: string; reason: string }[] = [];

  for (const ip of ips) {
    try {
      await prisma.universityIp.create({
        data: { universityId: uid, ipAddress: ip },
      });
      created.push(ip);
    } catch (e: any) {
      if (e?.code === "P2002") failed.push({ ip, reason: "IP already assigned to some university" });
      else failed.push({ ip, reason: "Failed" });
    }
  }

  return NextResponse.json({ created, failed });
}
