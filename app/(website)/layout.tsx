import { ReactNode } from "react";
import WebsiteHeader from "@/components/website/WebsiteHeader";
import WebsiteFooter from "@/components/website/WebsiteFooter";
import BootstrapClient from "@/components/website/BootstrapClient";
import "bootstrap/dist/css/bootstrap.min.css";

export const runtime = "nodejs";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <BootstrapClient />
      <WebsiteHeader />
        <main className="container-fluid p-0">{children}</main>
      <WebsiteFooter />
    </>
  );
}
