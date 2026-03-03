// lib/auth-options.ts
import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/db";
import { verifyPassword } from "@/lib/password";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        loginType: { label: "loginType", type: "text" }, // "admin" | "university"
        username: { label: "Username/Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(creds) {
        const loginType = (creds?.loginType || "").toString();
        const username = (creds?.username || "").toString().trim();
        const password = (creds?.password || "").toString();

        if (!loginType || !username || !password) return null;

        // ✅ ADMIN login (existing behavior)
        if (loginType === "admin") {
          const admin = await prisma.admin.findUnique({ where: { email: username } });
          if (!admin) return null;

          const ok = await verifyPassword(password, admin.password);
          if (!ok) return null;

          return {
            id: String(admin.id),
            name: admin.name,
            email: admin.email,
            role: "ADMIN",
          };
        }

        // ✅ UNIVERSITY login
        if (loginType === "university") {
          const uni = await prisma.university.findUnique({ where: { username } });
          if (!uni || !uni.isActive) return null;

          const ok = await verifyPassword(password, uni.passwordHash);
          if (!ok) return null;

          return {
            id: String(uni.id),
            name: uni.name,
            email: uni.email || null,
            role: "UNIVERSITY",
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.uid = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      (session.user as any).role = token.role;
      (session.user as any).uid = token.uid;
      return session;
    },
  },
  pages: {
    // Keep your admin login page as-is; we won't use this for university.
    signIn: "/admin/login",
  },
};
