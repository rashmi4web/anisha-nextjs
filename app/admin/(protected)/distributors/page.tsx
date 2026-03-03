import Link from "next/link";
import FlashAlert from "@/app/admin/_components/FlashAlert";
import ConfirmDeleteButton from "@/app/admin/_components/ConfirmDeleteButton";
import { prisma } from "@/lib/db";
import { deleteDistributorAction } from "./actions";

export const runtime = "nodejs";

const PAGE_SIZE = 50;

export default async function DistributorsList(props: any) {
  const searchParams = await props.searchParams;

  const page = Math.max(1, parseInt(searchParams?.page || "1", 10));
  const search = (searchParams?.search || "").trim();

  const skip = (page - 1) * PAGE_SIZE;

  // Build where condition
  const whereCondition = search
    ? {
        name: {
          contains: search,
        },
      }
    : {};

  const [total, rows] = await Promise.all([
    prisma.distributor.count({ where: whereCondition }),
    prisma.distributor.findMany({
      where: whereCondition,
      orderBy: { id: "desc" },
      skip,
      take: PAGE_SIZE,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
      },
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const startSr = skip + 1;

  return (
    <div className="container-fluid">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="h4 mb-0">Distributors</h1>

        <Link href="/admin/distributors/new" className="btn btn-primary">
          Add Distributor
        </Link>
      </div>

      <FlashAlert
        success={searchParams?.success}
        error={searchParams?.error}
      />

      {/* 🔎 SEARCH BOX */}
      <div className="card mb-3">
        <div className="card-body">
          <form method="get" className="row g-2 align-items-center">
            <div className="col-md-4">
              <input
                type="text"
                name="search"
                defaultValue={search}
                placeholder="Search by distributor name..."
                className="form-control"
              />
            </div>

            <div className="col-auto">
              <button type="submit" className="btn btn-outline-primary">
                Search
              </button>
            </div>

            {search && (
              <div className="col-auto">
                <Link
                  href="/admin/distributors"
                  className="btn btn-outline-secondary"
                >
                  Clear
                </Link>
              </div>
            )}
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-striped mb-0">
              <thead>
                <tr>
                  <th style={{ width: 80 }}>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th style={{ width: 180 }}>Phone</th>
                  <th style={{ width: 160 }} className="text-end">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={r.id}>
                    <td>{startSr + idx}</td>
                    <td>{r.name}</td>
                    <td>{r.email}</td>
                    <td>{r.phone || "-"}</td>
                    <td className="text-end">
                      <Link
                        href={`/admin/distributors/${r.id}/edit`}
                        className="btn btn-sm btn-outline-primary me-2"
                      >
                        <i className="bi bi-pencil" />
                      </Link>

                      <ConfirmDeleteButton
                        message={`Delete distributor "${r.name}"?`}
                        action={async () => {
                          "use server";
                          await deleteDistributorAction(r.id);
                        }}
                      >
                        <i className="bi bi-trash" />
                      </ConfirmDeleteButton>
                    </td>
                  </tr>
                ))}

                {rows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center p-4">
                      No distributors found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center p-3">
            <div className="text-muted">
              Page {page} of {totalPages} (Total: {total})
            </div>

            <div className="btn-group">
              <Link
                className={`btn btn-outline-secondary btn-sm ${
                  page <= 1 ? "disabled" : ""
                }`}
                href={`/admin/distributors?page=${page - 1}&search=${search}`}
              >
                Prev
              </Link>

              <Link
                className={`btn btn-outline-secondary btn-sm ${
                  page >= totalPages ? "disabled" : ""
                }`}
                href={`/admin/distributors?page=${page + 1}&search=${search}`}
              >
                Next
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
