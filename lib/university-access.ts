// lib/university-access.ts
import { prisma } from "@/lib/db";
import { getClientIp, normalizeIp } from "@/lib/ip";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";

export type UniBrowseMode = "IP" | "LOGIN";

export async function getUniversitySession() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;
  const role = (session.user as any).role;
  if (role !== "UNIVERSITY") return null;
  return session;
}

/**
 * Returns:
 * - university (if user is recognized by IP or session)
 * - browseMode ("IP" or "LOGIN")
 * - isIpRecognized
 */
export async function resolveUniversityContext() {
  const ip = normalizeIp(await getClientIp());
  const session = await getUniversitySession();

  // If logged in as university → that is LOGIN mode (ignores IP checks for reading)
  if (session) {
    const universityId = Number((session.user as any).uid);
    const university = await prisma.university.findUnique({
      where: { id: universityId },
    });
    return { university, browseMode: "LOGIN" as UniBrowseMode, isIpRecognized: false, ip };
  }

  // Not logged in → try to match IP
  const ipRow = await prisma.universityIp.findUnique({ where: { ipAddress: ip } });
  if (!ipRow) return { university: null, browseMode: null, isIpRecognized: false, ip };

  const university = await prisma.university.findUnique({ where: { id: ipRow.universityId } });
  return { university, browseMode: "IP" as UniBrowseMode, isIpRecognized: true, ip };
}
