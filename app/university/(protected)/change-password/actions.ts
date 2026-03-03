"use server";

import { prisma } from "@/lib/db";
import { getUniversitySession } from "@/lib/university-access";
import { verifyPassword, hashPassword } from "@/lib/password";

export async function changeUniversityPassword(oldPassword: string, newPassword: string) {
  const session = await getUniversitySession();
  if (!session) return { ok: false, message: "Unauthorized." };

  const universityId = Number((session.user as any).uid);
  const uni = await prisma.university.findUnique({ where: { id: universityId } });
  if (!uni) return { ok: false, message: "Unauthorized." };

  const ok = await verifyPassword(oldPassword, uni.passwordHash);
  if (!ok) return { ok: false, message: "Existing password is incorrect." };

  await prisma.university.update({
    where: { id: universityId },
    data: { passwordHash: await hashPassword(newPassword) },
  });

  return { ok: true, message: "Password updated successfully." };
}
