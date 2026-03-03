"use client";

import { signOut } from "next-auth/react";

export default function UniversityLogoutBtn() {
  return (
    <button
      className="btn btn-danger btn-sm"
      onClick={() => signOut({ callbackUrl: "/university/login" })}
    >
      <i className="bi bi-power"></i>
    </button>
  );
}
