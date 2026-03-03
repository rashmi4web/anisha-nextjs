"use client";

import { useState } from "react";
import { requestUniversityReset } from "../actions";

export default function ForgotUi() {
  const [username, setUsername] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await requestUniversityReset(username);
    setMsg(res.message);
    // TEMP: show token for testing
    setToken((res as any).token || null);
  }

  return (
    <form onSubmit={onSubmit}>
      {msg && <div className="alert alert-info">{msg}</div>}

      <div className="mb-3">
        <label className="form-label">Username</label>
        <input className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>

      <button className="btn btn-book-primary w-100">Generate Reset Link</button>

      {token && (
        <div className="mt-3 small">
          Test Link: <a href={`/university/reset-password/${token}`}>Open reset page</a>
        </div>
      )}
    </form>
  );
}
