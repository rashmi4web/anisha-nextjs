// app/university/page.tsx
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { resolveUniversityContext } from "@/lib/university-access";

export const runtime = "nodejs";

export default async function UniversityRoot() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;

  // Logged in university → dashboard
  if (session && role === "UNIVERSITY") {
    redirect("/university/dashboard");
  }

  // Not logged in → IP match?
  const ctx = await resolveUniversityContext();

  if (!ctx.university) {
    redirect("/university/login");
  }

  // IP_BASED → go directly to ebooks in IP mode
  if (ctx.university.accessRights === "IP_BASED") {
    redirect("/university/ebooks?mode=ip");
  }

  // BOTH and on registered IP → send to login (login page will show link later)
  // LOGIN_BASED → login
  redirect("/university/login");
}
