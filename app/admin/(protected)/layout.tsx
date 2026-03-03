import { ReactNode } from "react";
import AdminShell from "@/components/admin/AdminShell";
import Providers from "@/components/Providers";
import BootstrapInit from "./BootstrapInit";

export const runtime = "nodejs";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Providers>
    	<BootstrapInit />
      <AdminShell>{children}</AdminShell>
    </Providers>
  );
}
