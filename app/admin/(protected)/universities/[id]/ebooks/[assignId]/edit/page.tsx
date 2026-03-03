"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function EditEbookAssignmentPage() {
  const router = useRouter();
  const params = useParams();
  const uid = Number(params.id);
  const assignId = Number(params.assignId);

  const [eisbn, setEisbn] = useState("");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  // Similar to IP edit: we’re keeping it simple without a GET single API.
  // If you want auto-load current eisbn, tell me and I’ll add GET API + update this page.

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setSaving(true);

    const res = await fetch(`/api/admin/universities/${uid}/ebooks/${assignId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ eisbn }),
    });

    const data = await res.json().catch(() => ({}));
    setSaving(false);

    if (!res.ok) {
      setErr(data.message || "Update failed");
      return;
    }

    router.push(`/admin/universities/${uid}/ebooks?page=1`);
  }

  return (
    <div className="container-fluid py-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Edit Assigned eISBN</h4>
        <button className="btn btn-outline-secondary" onClick={() => router.back()}>
          Back
        </button>
      </div>

      <div className="card">
        <div className="card-body">
          {err && <div className="alert alert-danger">{err}</div>}

          <form onSubmit={submit}>
            <label className="form-label">eISBN *</label>
            <input className="form-control" value={eisbn} onChange={(e) => setEisbn(e.target.value)} required />

            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-primary" type="submit" disabled={saving}>
                {saving ? "Saving..." : "Update"}
              </button>
              <button className="btn btn-outline-secondary" type="button" onClick={() => router.push(`/admin/universities/${uid}/ebooks?page=1`)}>
                Cancel
              </button>
            </div>

            <div className="text-muted small mt-2">
              Note: Only valid eISBN that exists in Books can be assigned.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
