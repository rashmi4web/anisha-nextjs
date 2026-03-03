"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditIpPage() {
  const router = useRouter();
  const params = useParams();
  const uid = Number(params.id);
  const ipId = Number(params.ipId);

  const [ipAddress, setIpAddress] = useState("");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // We don’t have GET api for single IP; easiest: user edits directly. If you want GET, tell me and I’ll add it.
  useEffect(() => {
    setIpAddress("");
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setSaving(true);

    const res = await fetch(`/api/admin/universities/${uid}/ips/${ipId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ ipAddress }),
    });

    const data = await res.json().catch(() => ({}));
    setSaving(false);

    if (!res.ok) {
      setErr(data.message || "Update failed");
      return;
    }

    router.push(`/admin/universities/${uid}/ips?page=1`);
  }

  return (
    <div className="container-fluid py-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Edit IP Address</h4>
        <button className="btn btn-outline-secondary" onClick={() => router.back()}>
          Back
        </button>
      </div>

      <div className="card">
        <div className="card-body">
          {err && <div className="alert alert-danger">{err}</div>}

          <form onSubmit={submit}>
            <label className="form-label">IP Address *</label>
            <input className="form-control" value={ipAddress} onChange={(e) => setIpAddress(e.target.value)} required />

            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-primary" type="submit" disabled={saving}>
                {saving ? "Saving..." : "Update"}
              </button>
              <button className="btn btn-outline-secondary" type="button" onClick={() => router.push(`/admin/universities/${uid}/ips?page=1`)}>
                Cancel
              </button>
            </div>

            <div className="text-muted small mt-2">
              Tip: If this IP is already used by some other university, the system will show conflict error.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
