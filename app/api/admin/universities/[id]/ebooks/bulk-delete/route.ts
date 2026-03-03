import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth-guard";

function getUniversityId(req: Request) {
  const parts = new URL(req.url).pathname.split("/");
  return Number(parts[parts.indexOf("universities") + 1]);
}

export async function POST(req: Request) {
  const auth = await requireRole(["admin"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const uid = getUniversityId(req);
  if (!uid) return NextResponse.json({ message: "Invalid university id" }, { status: 400 });

  const body = await req.json();
  const ids: number[] = Array.isArray(body.ids) ? body.ids.map(Number).filter(Boolean) : [];

  if (ids.length === 0) {
    return NextResponse.json({ message: "Select at least one eBook" }, { status: 400 });
  }

  const result = await prisma.universityBook.deleteMany({
    where: { universityId: uid, id: { in: ids } },
  });

  return NextResponse.json({ deleted: result.count });
}
