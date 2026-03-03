"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { formatDate } from "@/lib/ui";

type IpRow = {
  id: number;
  ipAddress: string;
  createdAt: string;
};

export default function UniversityIpsPage() {
  const params = useParams();
  const uid = Number(params.id);

  const router = useRouter();
  const sp = useSearchParams();

  const page = Number(sp.get("page") || "1");
  const qParam = sp.get("q") || "";

  const [q, setQ] = useState(qParam);
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<IpRow[]>([]);
  const [total, setTotal] = useState(0);

  const [bulkText, setBulkText] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const pageSize = 50;
  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / pageSize)), [total]);

  const [selected, setSelected] = useState<Record<number, boolean>>({});

  // ✅ NEW: toggle for Add IP form (hidden by default)
  const [showAddForm, setShowAddForm] = useState(false);

  async function load() {
    setLoading(true);
    setErr(null);
    setMsg(null);

    const res = await fetch(
      `/api/admin/universities/${uid}/ips?page=${page}&q=${encodeURIComponent(qParam)}`,
      { credentials: "include" }
    );
    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (!res.ok) {
      setErr(data.message || "Failed to load");
      return;
    }

    setRows(data.rows || []);
    setTotal(data.total || 0);
    setSelected({});
  }

  useEffect(() => {
    setQ(qParam);
    if (uid) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid, page, qParam]);

  function applySearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    params.set("page", "1");
    router.push(`/admin/universities/${uid}/ips?${params.toString()}`);
  }

  function goToPage(p: number) {
    const params = new URLSearchParams();
    if (qParam.trim()) params.set("q", qParam.trim());
    params.set("page", String(p));
    router.push(`/admin/universities/${uid}/ips?${params.toString()}`);
  }

  async function addBulk() {
    setErr(null);
    setMsg(null);

    const res = await fetch(`/api/admin/universities/${uid}/ips`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ ipAddresses: bulkText }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setErr(data.message || "Failed to add IP(s)");
      return;
    }

    const created = (data.created || []).length;
    const failed = (data.failed || []).length;

    setMsg(`Added: ${created} | Failed: ${failed}`);
    setBulkText("");

    // ✅ Optional: auto-hide form after successful add
    setShowAddForm(false);

    load();
  }

  async function deleteOne(ipId: number) {
    if (!confirm("Are you sure you want to delete this IP address?")) return;

    const res = await fetch(`/api/admin/universities/${uid}/ips/${ipId}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      alert(d.message || "Delete failed");
      return;
    }

    load();
  }

  const selectedIds = Object.entries(selected)
    .filter(([, v]) => v)
    .map(([k]) => Number(k));

  async function bulkDelete() {
    if (selectedIds.length === 0) {
      alert("Please select at least one IP.");
      return;
    }
    if (!confirm(`Delete ${selectedIds.length} selected IP address(es)?`)) return;

    const res = await fetch(`/api/admin/universities/${uid}/ips/bulk-delete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ ids: selectedIds }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert(data.message || "Bulk delete failed");
      return;
    }

    load();
  }

  function toggleAll(checked: boolean) {
    const map: Record<number, boolean> = {};
    if (checked) rows.forEach((r) => (map[r.id] = true));
    setSelected(map);
  }

  return (
    <div className="container-fluid py-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h4 className="mb-0">Manage IP Addresses</h4>
        </div>

        <div className="d-flex gap-2">
          <Link className="btn btn-outline-secondary" href="/admin/universities?page=1">
            Back to Universities
          </Link>

          <Link className="btn btn-outline-secondary" href={`/admin/universities/${uid}/ebooks`}>
            <i className="bi bi-journal-bookmark me-1" />
            Manage eBooks
          </Link>

          <button
            type="button"
            className={`btn ${showAddForm ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setShowAddForm((s) => !s)}
          >
            <i className="bi bi-plus-lg me-1" />
            {showAddForm ? "Hide Add Form" : "Add IP Addresses"}
          </button>
        </div>
      </div>

      {(err || msg) && (
        <div className="mb-3">
          {err && <div className="alert alert-danger mb-2">{err}</div>}
          {msg && <div className="alert alert-success mb-0">{msg}</div>}
        </div>
      )}

      {showAddForm && (
        <div className="card mb-3">
          <div className="card-body">
            <div className="row g-2">
              <div className="col-md-10">
                <label className="form-label">Add IP Address(es)</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder="Enter multiple IPs separated by comma OR one per line"
                />
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button className="btn btn-primary w-100" type="button" onClick={addBulk}>
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search + Bulk Delete */}
      <form onSubmit={applySearch} className="card card-body mb-3">
        <div className="row g-2 align-items-end">
          <div className="col-md-8">
            <label className="form-label">Search IP</label>
            <input
              className="form-control"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search any IP..."
            />
          </div>
          <div className="col-md-4 d-flex gap-2">
            <button className="btn btn-secondary w-100" type="submit">
              <i className="bi bi-search me-1" /> Search
            </button>
            <button
              className="btn btn-outline-secondary w-100"
              type="button"
              onClick={() => router.push(`/admin/universities/${uid}/ips?page=1`)}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="d-flex justify-content-end mt-3">
          <button className="btn btn-danger" type="button" onClick={bulkDelete}>
            <i className="bi bi-trash me-1" />
            Delete Selected
          </button>
        </div>
      </form>

      {/* Table */}
      <div className="card">
        <div className="card-body">
          {loading ? (
            <div>Loading...</div>
          ) : rows.length === 0 ? (
            <div className="text-muted">No IP addresses found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead>
                  <tr>
                    <th style={{ width: 50 }}>
                      <input
                        type="checkbox"
                        className="form-check-input"
                        onChange={(e) => toggleAll(e.target.checked)}
                        checked={rows.length > 0 && rows.every((r) => selected[r.id])}
                      />
                    </th>
                    <th style={{ width: 80 }}>S.No</th>
                    <th>IP Address</th>
                    <th style={{ width: 160 }}>Added On</th>
                    <th style={{ width: 140 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, idx) => {
                    const serial = (page - 1) * pageSize + idx + 1;
                    return (
                      <tr key={r.id}>
                        <td>
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={!!selected[r.id]}
                            onChange={(e) =>
                              setSelected((p) => ({ ...p, [r.id]: e.target.checked }))
                            }
                          />
                        </td>
                        <td>{serial}</td>
                        <td className="fw-semibold">{r.ipAddress}</td>
                        <td>{formatDate(r.createdAt)}</td>
                        <td className="d-flex gap-2">
                          {/*<Link
                            className="btn btn-sm btn-outline-primary"
                            href={`/admin/universities/${uid}/ips/${r.id}/edit`}
                            title="Edit"
                          >
                            <i className="bi bi-pencil" />
                          </Link>*/}
                          <button
                            className="btn btn-sm btn-outline-danger"
                            type="button"
                            title="Delete"
                            onClick={() => deleteOne(r.id)}
                          >
                            <i className="bi bi-trash" />
                          </button>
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
              Total: <b>{total}</b> | Page <b>{page}</b> of{" "}
              <b>{totalPages}</b>
            </div>

            <div className="btn-group">
              <button
                className="btn btn-outline-secondary btn-sm"
                disabled={page <= 1}
                onClick={() => goToPage(page - 1)}
              >
                Prev
              </button>
              <button
                className="btn btn-outline-secondary btn-sm"
                disabled={page >= totalPages}
                onClick={() => goToPage(page + 1)}
              >
                Next
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
