"use client";

import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function UniversityLoginForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const callbackUrl = sp.get("callbackUrl") || "/university/dashboard";
    const res = await signIn("credentials", {
      redirect: false,
      loginType: "university",
      username,
      password,
      callbackUrl,
    });

    if (!res?.ok) {
      setMsg("Invalid username or password.");
      return;
    }
    router.push(callbackUrl);
  }

  return (
    <form onSubmit={onSubmit}>
      {msg && <div className="alert alert-danger">{msg}</div>}

      <div className="mb-3">
        <label className="form-label">Username</label>
        <input className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>

      <button className="btn btn-book-primary mt-2 w-100" type="submit">
        Login
      </button>
    </form>
  );
}
