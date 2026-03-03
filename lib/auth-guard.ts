// lib/auth-guard.ts
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";

type Role = "ADMIN" | "UNIVERSITY";

/**
 * Use:
 *   requireRole(["ADMIN"])
 *   requireRole(["UNIVERSITY"])
 *   requireRole(["ADMIN","UNIVERSITY"])
 */
export async function requireRole(allowed: Role[]) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role as Role | undefined;

  if (!session || !role || !allowed.includes(role)) {
    return { ok: false as const, session: null };
  }

  return { ok: true as const, session };
}
