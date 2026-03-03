"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      type="button"
      className="btn btn-danger btn-sm"
      onClick={() => signOut({ callbackUrl: "/admin/login" })}
    >
      <i className="bi bi-power"></i>
    </button>
  );
}
