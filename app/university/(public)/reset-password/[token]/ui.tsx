"use client";

import { useState } from "react";
import { resetUniversityPassword } from "../../actions";
import { useRouter } from "next/navigation";

export default function ResetUi({ token }: { token: string }) {
  const router = useRouter();
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    if (p1.length < 6) return setMsg("Password must be at least 6 characters.");
    if (p1 !== p2) return setMsg("Passwords do not match.");

    const res = await resetUniversityPassword(token, p1);
    setMsg(res.message);

    if (res.ok) router.push("/university/login");
  }

  return (
    <form onSubmit={onSubmit}>
      {msg && <div className="alert alert-info">{msg}</div>}

      <div className="mb-3">
        <label className="form-label">New Password</label>
        <input type="password" className="form-control" value={p1} onChange={(e) => setP1(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">Confirm New Password</label>
        <input type="password" className="form-control" value={p2} onChange={(e) => setP2(e.target.value)} />
      </div>

      <button className="btn btn-dark w-100">Update Password</button>
    </form>
  );
}
