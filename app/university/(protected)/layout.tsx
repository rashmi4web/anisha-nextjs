// app/university/(protected)/layout.tsx
import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { resolveUniversityContext } from "@/lib/university-access";
import UniversityLogoutBtn from "./logout-btn";

export const runtime = "nodejs";

export default async function UniversityProtectedLayout({
  children,
  searchParams,
}: {
  children: ReactNode;
  searchParams?: { mode?: string };
}) {
  const ctx = await resolveUniversityContext();
  const session = await getServerSession(authOptions);

  // If university not known by session or IP
  if (!ctx.university) {
    redirect("/university/login");
  }

  const rights = ctx.university.accessRights;

  const isLoggedIn = !!session && (session.user as any)?.role === "UNIVERSITY";

  // IP recognized by resolveUniversityContext() when not logged in and IP matches
  const isIpRecognized = ctx.browseMode === "IP";

  // Determine if this request is in IP mode (for BOTH, your ip-browse sets ?mode=ip)
  const mode = (searchParams?.mode || "").toLowerCase();
  const isIpMode =
    rights === "IP_BASED" ||
    (rights === "BOTH" && (mode === "ip" || isIpRecognized));

  // ---------------------------
  // Access rules
  // ---------------------------
  if (rights === "LOGIN_BASED" && !isLoggedIn) {
    redirect("/university/login");
  }

  if (rights === "IP_BASED" && !isIpRecognized) {
    redirect("/university/login");
  }

  if (rights === "BOTH" && !isLoggedIn && !isIpMode) {
    // Not logged in and not browsing via IP mode
    redirect("/university/login");
  }

  // Menu rules:
  // - IP_BASED: only Dashboard | eBooks Accessible | Logout
  // - BOTH:
  //   - if IP mode: limited menu
  //   - if logged in: full menu
  const showFullMenu = isLoggedIn && !(rights === "IP_BASED");

  const keepMode = isIpMode ? "?mode=ip" : "";

  return (
    <div className="container py-3">
      <div className="innerheader rounded-md p-4 d-flex justify-content-between align-items-start mb-3">
        <div>
          <h2 className="fw-bold">{ctx.university.name}</h2>
          <h4 className="text-white">University Panel</h4>
        </div>
        <UniversityLogoutBtn />
      </div>
      <div className="custom-navbar">
        <div className="nav-container">
          <div className="menu text-lg md:flex gap-2 pb-4">
            
                <Link className="btn btn-outline-primary rounded-pill px-4" href={`/university/dashboard${keepMode}`}>
                  Dashboard
                </Link>
                <Link className="btn btn-outline-primary rounded-pill px-4 md:ms-2" href={`/university/ebooks${keepMode}`}>
                  eBooks Accessible
                </Link>
            
              {showFullMenu && (
                <>
                    <Link className="btn btn-outline-primary rounded-pill px-4 md:ms-2" href="/university/stats">
                      eBooks Stats
                    </Link>
                    <Link className="btn btn-outline-primary rounded-pill px-4 md:ms-2" href="/university/change-password">
                      Change Password
                    </Link>
                </>
              )}
            
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
