// components/admin/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const nav = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Subjects", href: "/admin/subjects" },
  { label: "Publishers", href: "/admin/publishers" },
  { label: "Books", href: "/admin/books" },
  { label: "University", href: "/admin/universities" },
  /*{ label: "Statistics", href: "/admin/statistics" },*/
  { label: "Distributors", href: "/admin/distributors" },
  { label: "Pages", href: "/admin/pages" },
  { label: "Home Slider", href: "/admin/home-slider" },
  { label: "Settings", href: "/admin/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="bg-white border-end" style={{ width: 260 }}>
      <div className="p-3 border-bottom fw-semibold">Navigation</div>
      <div className="list-group list-group-flush">
        {nav.map((item) => {
          const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`list-group-item list-group-item-action ${active ? "active" : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
            {/* Logout button */}
      <div className="p-3 border-top">
        <button
          type="button"
          className="btn btn-outline-danger w-100"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
