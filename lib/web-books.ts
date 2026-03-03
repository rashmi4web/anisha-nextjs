// lib/web-books.ts
import { prisma } from "@/lib/db";

export async function getAllActiveSubjects() {
  return prisma.subject.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, slug: true },
  });
}

export async function getSubjectBySlug(slug: string) {
  return prisma.subject.findUnique({
    where: { slug },
    select: { id: true, name: true, slug: true, isActive: true },
  });
}

export async function canReadEbookByIp(eisbn: string, ipAddress: string) {
  if (!eisbn || !ipAddress) return false;

  const uni = await prisma.university.findFirst({
    where: {
      isActive: true,
      accessRights: { in: ["IP_BASED", "BOTH"] },
      ipAddresses: { some: { ipAddress } },
      assignedEbooks: { some: { eisbn } },
    },
    select: { id: true },
  });

  return !!uni;
}
