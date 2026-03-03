"use server";

import crypto from "crypto";
import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";

function sha256(s: string) {
  return crypto.createHash("sha256").update(s).digest("hex");
}

export async function requestUniversityReset(username: string) {
  const u = await prisma.university.findUnique({ where: { username: username.trim() } });
  if (!u || !u.isActive) {
    // don't reveal
    return { ok: true, message: "If your account exists, reset link has been generated." };
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = sha256(rawToken);
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes

  await prisma.universityResetToken.create({
    data: { universityId: u.id, tokenHash, expiresAt },
  });

  // ✅ For now: return token so you can test.
  // Later you can email `${APP_URL}/university/reset-password/${rawToken}`
  return {
    ok: true,
    message: "Reset link generated. (Email integration pending)",
    token: rawToken,
  };
}

export async function resetUniversityPassword(rawToken: string, newPassword: string) {
  const tokenHash = sha256(rawToken);
  const row = await prisma.universityResetToken.findUnique({ where: { tokenHash } });
  if (!row || row.usedAt) return { ok: false, message: "Invalid or used token." };
  if (row.expiresAt.getTime() < Date.now()) return { ok: false, message: "Token expired." };

  await prisma.university.update({
    where: { id: row.universityId },
    data: { passwordHash: await hashPassword(newPassword) },
  });

  await prisma.universityResetToken.update({
    where: { id: row.id },
    data: { usedAt: new Date() },
  });

  return { ok: true, message: "Password updated successfully." };
}
