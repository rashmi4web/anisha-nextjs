import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getClientIpFromHeaders, normalizeIp } from "@/lib/ip";

export const runtime = "nodejs";

export async function GET() {
  const ip = normalizeIp(await getClientIpFromHeaders());

  if (!ip || ip === "0.0.0.0") {
    return NextResponse.json({ ok: true, ip, matched: false });
  }

  const ipRow = await prisma.universityIp.findUnique({
    where: { ipAddress: ip },
    select: { universityId: true },
  });

  if (!ipRow) {
    return NextResponse.json({ ok: true, ip, matched: false });
  }

  const uni = await prisma.university.findUnique({
    where: { id: ipRow.universityId },
    select: { id: true, accessRights: true, name: true, isActive: true },
  });

  if (!uni || !uni.isActive) {
    return NextResponse.json({ ok: true, ip, matched: false });
  }

  return NextResponse.json({
    ok: true,
    ip,
    matched: true,
    universityId: uni.id,
    universityName: uni.name,
    accessRights: uni.accessRights, // "IP_BASED" | "LOGIN_BASED" | "BOTH"
  });
}
