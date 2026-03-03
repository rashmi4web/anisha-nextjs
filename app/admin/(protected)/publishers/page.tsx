import Link from "next/link";
import { prisma } from "@/lib/db";
import ConfirmSubmitButton from "@/components/admin/ConfirmSubmitButton";
import { deletePublisher } from "./actions";

export const runtime = "nodejs";

export default async function PublishersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string; success?: string }>;
}) {
  const sp = await searchParams;

  const q = (sp.q || "").trim();
  const page = Math.max(parseInt(sp.page || "1", 10), 1);
  const success = sp.success ? decodeURIComponent(sp.success) : "";

  const take = 50;
  const skip = (page - 1) * take;

  const where = {
    isActive: true,
    ...(q ? { name: { contains: q } } : {}),
  };

  const [total, rows] = await Promise.all([
    prisma.publisher.count({ where }),
    prisma.publisher.findMany({
      where,
      orderBy: { name: "asc" },
      skip,
      take,
      select: { id: true, name: true },
    }),
  ]);

  const totalPages = Math.max(Math.ceil(total / take), 1);

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Publishers</h4>
        <Link className="btn btn-primary" href="/admin/publishers/new">
          Add Publisher
        </Link>
      </div>

      {success && <div className="alert alert-success">{success}</div>}

      <form className="card card-body mb-3" method="get">
        <div className="row g-2 align-items-center">
          <div className="col-md-4">
            <input
              name="q"
              defaultValue={q}
              className="form-control"
              placeholder="Search publisher name..."
            />
          </div>

          <div className="col-md-8 d-flex gap-2">
            <button className="btn btn-dark" type="submit">
              Search
            </button>
            <Link className="btn btn-outline-secondary" href="/admin/publishers">
              Reset
            </Link>
          </div>
        </div>
      </form>

      <div className="card">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th style={{ width: 80 }}>#</th>
                <th>Name</th>
                <th style={{ width: 240 }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((r, idx) => (
                <tr key={r.id}>
                  <td>{skip + idx + 1}</td>
                  <td className="fw-semibold">{r.name}</td>

                  <td className="d-flex gap-2">
                    <Link
                      className="btn btn-sm btn-outline-primary"
                      href={`/admin/publishers/${r.id}/edit`}
                    >
                      Edit
                    </Link>

                    <form
                      action={async () => {
                        "use server";
                        await deletePublisher(r.id);
                      }}
                    >
                      <ConfirmSubmitButton message="Are you sure you want to delete this publisher?" />
                    </form>
                  </td>
                </tr>
              ))}

              {rows.length === 0 && (
                <tr>
                  <td colSpan={3} className="text-center text-muted py-4">
                    No publishers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card-body d-flex justify-content-between align-items-center">
          <div className="small text-muted">
            Showing {rows.length} of {total}
          </div>

          <div className="d-flex gap-2">
            <Link
              className={`btn btn-sm btn-outline-secondary ${page <= 1 ? "disabled" : ""}`}
              href={`/admin/publishers?page=${page - 1}&q=${encodeURIComponent(q)}`}
            >
              Prev
            </Link>

            <span className="align-self-center small">
              Page {page} / {totalPages}
            </span>

            <Link
              className={`btn btn-sm btn-outline-secondary ${page >= totalPages ? "disabled" : ""}`}
              href={`/admin/publishers?page=${page + 1}&q=${encodeURIComponent(q)}`}
            >
              Next
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
