// app/university/(public)/layout.tsx
import { ReactNode } from "react";
import "../../globals.css";

// ✅ add Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.css";

export const runtime = "nodejs";

export default function UniversityPublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
    <div className="container py-4" style={{ maxWidth: 520 }}>
      {children}
    </div>
    </>
  );
}
