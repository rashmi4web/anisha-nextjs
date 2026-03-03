"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { setFlash } from "@/lib/flash";

export default function UniversityCreatePage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    contactPerson: "",
    email: "",
    mobile: "",
    username: "",
    password: "",
    accessRights: "LOGIN_BASED",
    isActive: true,
  });

  function setField(k: string, v: any) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setSaving(true);

    const res = await fetch("/api/admin/universities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(form),
    });

    const data = await res.json().catch(() => ({}));
    setSaving(false);

    if (!res.ok) {
      setErr(data.message || "Failed to create");
      return;
    }
    
    setFlash("success", "University added successfully.");
    router.push("/admin/universities?page=1");
  }

  return (
    <div className="container-fluid py-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Add University</h4>
        <button className="btn btn-outline-secondary" onClick={() => router.back()}>
          Back
        </button>
      </div>

      <div className="card">
        <div className="card-body">
          {err && <div className="alert alert-danger">{err}</div>}

          <form onSubmit={submit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">University Name *</label>
                <input className="form-control" value={form.name} onChange={(e) => setField("name", e.target.value)} required />
              </div>

              <div className="col-md-6">
                <label className="form-label">Access Rights *</label>
                <select className="form-select" value={form.accessRights} onChange={(e) => setField("accessRights", e.target.value)}>
                  <option value="IP_BASED">IP based</option>
                  <option value="LOGIN_BASED">Login based</option>
                  <option value="BOTH">Both</option>
                </select>
              </div>

              <div className="col-md-12">
                <label className="form-label">Address</label>
                <input className="form-control" value={form.address} onChange={(e) => setField("address", e.target.value)} />
              </div>

              <div className="col-md-3">
                <label className="form-label">City</label>
                <input className="form-control" value={form.city} onChange={(e) => setField("city", e.target.value)} />
              </div>

              <div className="col-md-3">
                <label className="form-label">State</label>
                <input className="form-control" value={form.state} onChange={(e) => setField("state", e.target.value)} />
              </div>

              <div className="col-md-3">
                <label className="form-label">Country</label>
                <input className="form-control" value={form.country} onChange={(e) => setField("country", e.target.value)} />
              </div>

              <div className="col-md-3">
                <label className="form-label">Postal Code</label>
                <input className="form-control" value={form.postalCode} onChange={(e) => setField("postalCode", e.target.value)} />
              </div>

              <div className="col-md-4">
                <label className="form-label">Contact Person</label>
                <input className="form-control" value={form.contactPerson} onChange={(e) => setField("contactPerson", e.target.value)} />
              </div>

              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input className="form-control" value={form.email} onChange={(e) => setField("email", e.target.value)} />
              </div>

              <div className="col-md-4">
                <label className="form-label">Mobile</label>
                <input className="form-control" value={form.mobile} onChange={(e) => setField("mobile", e.target.value)} />
              </div>

              <div className="col-md-4">
                <label className="form-label">Username *</label>
                <input className="form-control" value={form.username} onChange={(e) => setField("username", e.target.value)} required />
              </div>

              <div className="col-md-4">
                <label className="form-label">Password *</label>
                <input className="form-control" type="password" value={form.password} onChange={(e) => setField("password", e.target.value)} required />
              </div>

              <div className="col-md-4 d-flex align-items-end">
                <div className="form-check">
                  <input
                    id="isActive"
                    className="form-check-input"
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setField("isActive", e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="isActive">
                    Active
                  </label>
                </div>
              </div>

              <div className="col-12 d-flex gap-2">
                <button className="btn btn-primary" type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save"}
                </button>
                <button className="btn btn-outline-secondary" type="button" onClick={() => router.push("/admin/universities?page=1")}>
                  Cancel
                </button>
              </div>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
