"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { accessRightsLabel, formatDate } from "@/lib/ui";
import FlashAlert from "@/app/admin/_components/FlashAlert";
import { setFlash } from "@/lib/flash";

type UniversityRow = {
  id: number;
  name: string;
  city: string | null;
  state: string | null;
  country: string | null;
  contactPerson: string | null;
  email: string | null;
  mobile: string | null;
  accessRights: string;
  isActive: boolean;
  createdAt: string;
};

export default function UniversitiesPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const page = Number(sp.get("page") || "1");
  const qParam = sp.get("q") || "";

  const [q, setQ] = useState(qParam);
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<UniversityRow[]>([]);
  const [total, setTotal] = useState(0);
  const pageSize = 50;

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / pageSize)), [total]);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/universities?page=${page}&q=${encodeURIComponent(qParam)}`, {
        credentials: "include",
      });
      const data = await res.json();
      setRows(data.rows || []);
      setTotal(data.total || 0);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setQ(qParam);
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, qParam]);

  function applySearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    params.set("page", "1");
    router.push(`/admin/universities?${params.toString()}`);
  }

  async function deleteUniversity(id: number) {
    if (!confirm("Are you sure you want to delete this university?")) return;

    const res = await fetch(`/api/admin/universities/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      alert(d.message || "Delete failed");
      return;
    }
    
    setFlash("success", "University deleted successfully.");
    load();
  }

  function goToPage(p: number) {
    const params = new URLSearchParams();
    if (qParam.trim()) params.set("q", qParam.trim());
    params.set("page", String(p));
    router.push(`/admin/universities?${params.toString()}`);
  }

  return (
    <div className="container-fluid py-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Universities</h4>
        <Link className="btn btn-primary" href="/admin/universities/new">
          <i className="bi bi-plus-lg me-1" /> Add University
        </Link>
      </div>
      
      <FlashAlert />

      <form onSubmit={applySearch} className="card card-body mb-3">
        <div className="row g-2 align-items-end">
          <div className="col-md-8">
            <label className="form-label">Search</label>
            <input
              className="form-control"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, address, contact person, email, mobile..."
            />
          </div>
          <div className="col-md-4 d-flex gap-2">
            <button className="btn btn-secondary w-100" type="submit">
              <i className="bi bi-search me-1" />
              Search
            </button>
            <button
              className="btn btn-outline-secondary w-100"
              type="button"
              onClick={() => router.push("/admin/universities?page=1")}
            >
              Reset
            </button>
          </div>
        </div>
      </form>

      <div className="card">
        <div className="card-body">
          {loading ? (
            <div>Loading...</div>
          ) : rows.length === 0 ? (
            <div className="text-muted">No universities found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead>
                  <tr>
                    <th style={{ width: 70 }}>S.No</th>
                    <th>University</th>
                    <th>Contact</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th style={{ width: 130 }}>Access</th>
                    <th style={{ width: 90 }}>Active</th>
                    <th style={{ width: 200 }}>Created</th>
                    <th style={{ width: 240 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, idx) => {
                    const serial = (page - 1) * pageSize + idx + 1;
                    return (
                      <tr key={r.id}>
                        <td>{serial}</td>
                        <td>
                          <div className="fw-semibold">{r.name}</div>
                          <div className="text-muted small">
                            {[r.city, r.state, r.country].filter(Boolean).join(", ")}
                          </div>
                        </td>
                        <td>{r.contactPerson || "-"}</td>
                        <td>{r.email || "-"}</td>
                        <td>{r.mobile || "-"}</td>
                        <td>{accessRightsLabel(r.accessRights)}</td>
                        <td>
                          {r.isActive ? (
                            <span className="badge text-bg-success">Yes</span>
                          ) : (
                            <span className="badge text-bg-secondary">No</span>
                          )}
                        </td>
                        <td>{formatDate(r.createdAt)}</td>
                        <td className="d-flex gap-2">
                          <Link className="btn btn-sm btn-outline-primary" href={`/admin/universities/${r.id}/edit`} title="Edit">
                            <i className="bi bi-pencil" />
                          </Link>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => deleteUniversity(r.id)}
                            title="Delete"
                            type="button"
                          >
                            <i className="bi bi-trash" />
                          </button>

                          <Link
                            className="btn btn-sm btn-outline-secondary"
                            href={`/admin/universities/${r.id}/ips`}
                            title="Manage IP Addresses"
                          >
                            <i className="bi bi-hdd-network" />
                          </Link>

                          <Link
                            className="btn btn-sm btn-outline-secondary"
                            href={`/admin/universities/${r.id}/ebooks`}
                            title="Manage eBooks"
                          >
                            <i className="bi bi-journal-bookmark" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="text-muted small">
              Total: <b>{total}</b> | Page <b>{page}</b> of <b>{totalPages}</b>
            </div>

            <div className="btn-group">
              <button className="btn btn-outline-secondary btn-sm" disabled={page <= 1} onClick={() => goToPage(page - 1)}>
                Prev
              </button>
              <button className="btn btn-outline-secondary btn-sm" disabled={page >= totalPages} onClick={() => goToPage(page + 1)}>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
