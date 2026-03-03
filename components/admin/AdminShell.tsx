// components/admin/AdminShell.tsx
import { ReactNode } from "react";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Topbar />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 p-3 p-md-4" style={{ background: "#f6f7fb" }}>
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}
