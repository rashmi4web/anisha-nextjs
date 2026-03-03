// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

function isAdminRole(role: any) {
  return role === "admin" || role === "ADMIN";
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // ✅ allow NextAuth + Next internals always
  if (
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // ✅ allow admin login page ALWAYS
  if (pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  // ✅ DO NOT protect /university via middleware
  // University supports IP based access + public pages
  if (pathname.startsWith("/university")) {
    return NextResponse.next();
  }

  // ✅ protect /admin only
  if (pathname.startsWith("/admin")) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

    if (!token || !isAdminRole((token as any).role)) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// ✅ run middleware ONLY for /admin
export const config = {
  matcher: ["/admin/:path*"],
};
