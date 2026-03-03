import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireRole } from "@/lib/auth-guard";

function getParams(req: Request) {
  const parts = new URL(req.url).pathname.split("/");
  const ipId = Number(parts[parts.length - 1]);
  const uid = Number(parts[parts.indexOf("universities") + 1]);
  return { uid, ipId };
}

export async function PUT(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const { uid, ipId } = getParams(req);
  if (!uid || !ipId) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  const body = await req.json();
  const ipAddress = String(body.ipAddress || "").trim().replace(/\s+/g, "");
  if (!ipAddress) return NextResponse.json({ message: "IP is required" }, { status: 400 });

  try {
    await prisma.universityIp.update({
      where: { id: ipId },
      data: { ipAddress },
    });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    if (e?.code === "P2002") {
      return NextResponse.json({ message: "IP already assigned to some university" }, { status: 409 });
    }
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const auth = await requireRole(["ADMIN"]);
  if (!auth.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 403 });

  const { uid, ipId } = getParams(req);
  if (!uid || !ipId) return NextResponse.json({ message: "Invalid id" }, { status: 400 });

  await prisma.universityIp.delete({ where: { id: ipId } });
  return NextResponse.json({ ok: true });
}
