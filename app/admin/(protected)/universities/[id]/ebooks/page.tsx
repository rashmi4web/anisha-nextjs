"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { formatDate } from "@/lib/ui";

type EbookRow = {
  id: number;
  eisbn: string;
  title: string;
  createdAt: string;
};

export default function UniversityEbooksPage() {
  const params = useParams();
  const uid = Number(params.id);

  const router = useRouter();
  const sp = useSearchParams();
  const page = Number(sp.get("page") || "1");

  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<EbookRow[]>([]);
  const [total, setTotal] = useState(0);
  const pageSize = 50;

  const [bulkText, setBulkText] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const [selected, setSelected] = useState<Record<number, boolean>>({});

  // ✅ NEW: Toggle Assign form
  const [showAssign, setShowAssign] = useState(false);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / pageSize)), [total]);

  async function load() {
    setLoading(true);
    setErr(null);
    setMsg(null);

    const res = await fetch(`/api/admin/universities/${uid}/ebooks?page=${page}`, { credentials: "include" });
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
    if (uid) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid, page]);

  function goToPage(p: number) {
    router.push(`/admin/universities/${uid}/ebooks?page=${p}`);
  }

  async function addBulk() {
    setErr(null);
    setMsg(null);

    const res = await fetch(`/api/admin/universities/${uid}/ebooks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ eisbns: bulkText }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setErr(data.message || "Failed to assign eBook(s)");
      return;
    }

    const created = (data.created || []).length;
    const failed = (data.failed || []).length;

    setMsg(`Assigned: ${created} | Failed: ${failed}`);
    setBulkText("");
    setShowAssign(false); // ✅ hide form after successful assign (optional)
    load();
  }

  async function deleteOne(assignId: number) {
    if (!confirm("Are you sure you want to unassign this eBook?")) return;

    const res = await fetch(`/api/admin/universities/${uid}/ebooks/${assignId}`, {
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

  async function bulkUnassign() {
    if (selectedIds.length === 0) {
      alert("Please select at least one eBook.");
      return;
    }
    if (!confirm(`Unassign ${selectedIds.length} selected eBook(s)?`)) return;

    const res = await fetch(`/api/admin/universities/${uid}/ebooks/bulk-delete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ ids: selectedIds }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert(data.message || "Bulk unassign failed");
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
          <h4 className="mb-0">Manage eBooks</h4>
        </div>

        <div className="d-flex gap-2">
          <Link className="btn btn-outline-secondary" href="/admin/universities?page=1">
            Back to Universities
          </Link>

          <Link className="btn btn-outline-secondary" href={`/admin/universities/${uid}/ips`}>
            <i className="bi bi-hdd-network me-1" />
            Manage IPs
          </Link>

          {/* ✅ NEW: Toggle Assign Form */}
          <button
            className="btn btn-dark"
            type="button"
            onClick={() => setShowAssign((p) => !p)}
          >
            <i className="bi bi-plus-circle me-1" />
            {showAssign ? "Hide Assign Form" : "Assign eBooks"}
          </button>
        </div>
      </div>

      {(err || msg) && (
        <div className="mb-3">
          {err && <div className="alert alert-danger mb-2">{err}</div>}
          {msg && <div className="alert alert-success mb-0">{msg}</div>}
        </div>
      )}

      {/* ✅ Bulk Add (Hidden by default) */}
      {showAssign && (
        <div className="card mb-3 border-dark">
          <div className="card-body">
            <div className="row g-2">
              <div className="col-md-10">
                <label className="form-label">Assign eBook(s) by eISBN</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder="Enter multiple eISBNs separated by comma OR one per line"
                />
              </div>
              <div className="col-md-2 d-flex align-items-end">
                <button className="btn btn-primary w-100" type="button" onClick={addBulk}>
                  Assign
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Unassign */}
      <div className="card card-body mb-3">
        <div className="d-flex justify-content-end">
          <button className="btn btn-danger" type="button" onClick={bulkUnassign}>
            <i className="bi bi-trash me-1" />
            Unassign Selected
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="card-body">
          {loading ? (
            <div>Loading...</div>
          ) : rows.length === 0 ? (
            <div className="text-muted">No eBooks assigned.</div>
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
                    <th style={{ width: 180 }}>eISBN</th>
                    <th>Title</th>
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
                        <td className="fw-semibold">{r.eisbn}</td>
                        <td>{r.title}</td>
                        <td>{formatDate(r.createdAt)}</td>
                        <td className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-danger"
                            type="button"
                            title="Unassign"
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
              Total: <b>{total}</b> | Page <b>{page}</b> of <b>{totalPages}</b>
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
