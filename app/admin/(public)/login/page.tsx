"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    const res = await signIn("credentials", {
      redirect: false,
      loginType: "admin",
      username: email.trim().toLowerCase(),
      password,
      callbackUrl: "/admin/dashboard",
    });

    if (!res?.ok) {
      setErr("Invalid email or password");
      return;
    }

    window.location.href = "/admin/dashboard";
  }

  return (
    <div className="login-container min-h-screen mx-auto items-center justify-center bg-pattern py-5" style={{ maxWidth: 520 }}>
      <div className="w-full fade-in">
        {/* Logo and Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl mb-3">
            <img src="/website/logo.png" width={'100'} alt="" />
          </div>
          <h2 className="font-semibold text-gray-900 mb-2">Admin Login</h2>
        </div>
      </div>

      {err && <div className="alert alert-danger">{err}</div>}
      <div className="bg-white rounded-3xl shadow-2xl border p-12 slide-in">
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-book-primary py-2 w-100">Login</button>
        </form>
      </div>
    </div>
  );
}
