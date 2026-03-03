// components/admin/Topbar.tsx
"use client";

import { signOut, useSession } from "next-auth/react";

export default function Topbar() {
  const { data } = useSession();
  const username = data?.user?.name || data?.user?.email || "User";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <span className="navbar-brand flex align-items-center fw-semibold"><img src="../../website/logo-white.png" width={'50px'} alt="" className="me-2" /> Anisha Publications</span>

      <div className="ms-auto d-flex align-items-center gap-3">
        <span className="text-white-50 small">Logged in: <span className="text-white">{username}</span></span>
        <button className="btn btn-danger btn-sm" onClick={() => signOut({ callbackUrl: "/admin/login" })}>
          <i className="bi bi-power"></i>
        </button>
      </div>
    </nav>
  );
}
