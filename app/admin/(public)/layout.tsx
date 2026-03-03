// app/admin/(public)/layout.tsx
import { ReactNode } from "react";
import Providers from "@/components/Providers";

export const runtime = "nodejs";

export default function AdminPublicLayout({ children }: { children: ReactNode }) {
  // Keep this minimal: no AdminShell here (login page should be clean)
  return <Providers>{children}</Providers>;
}
