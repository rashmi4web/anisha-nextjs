import { redirect } from "next/navigation";
import { resolveUniversityContext } from "@/lib/university-access";

export const runtime = "nodejs";

export default async function UniversityIpBrowsePage() {
  const ctx = await resolveUniversityContext();

  if (!ctx.university) redirect("/university/login");

  if (ctx.university.accessRights !== "BOTH") redirect("/university/login");

  // ✅ Put user into "IP mode" by redirecting to dashboard with query
  redirect("/university/dashboard?mode=ip");
}
