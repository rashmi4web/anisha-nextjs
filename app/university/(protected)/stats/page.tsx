import Link from "next/link";
import { prisma } from "@/lib/db";
import { resolveUniversityContext } from "@/lib/university-access";

export const runtime = "nodejs";

export default async function UniversityStatsPage({
  searchParams,
}: {
  searchParams?: { q?: string; from?: string; to?: string; page?: string };
}) {
  const ctx = await resolveUniversityContext();
  if (!ctx.university) return null;

  // Only for LOGIN mode (layout already hides menu for IP mode)
  const universityId = ctx.university.id;

  const q = (searchParams?.q || "").trim();
  const from = (searchParams?.from || "").trim();
  const to = (searchParams?.to || "").trim();
  const page = Math.max(1, parseInt(searchParams?.page || "1", 10) || 1);
  const perPage = 10;

  const dateFilter: any = {};
  if (from) dateFilter.gte = new Date(from + "T00:00:00");
  if (to) dateFilter.lte = new Date(to + "T23:59:59");

  const where: any = { universityId };
  if (q) where.ipAddress = { contains: q };
  if (from || to) where.createdAt = dateFilter;

  const [total, rows] = await Promise.all([
    prisma.universityDownload.count({ where }),
    prisma.universityDownload.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * perPage,
      take: perPage,
    }),
  ]);

  const eisbns = Array.from(new Set(rows.map((r) => r.eisbn)));
  const books = await prisma.book.findMany({
    where: { eisbn: { in: eisbns } },
    select: { eisbn: true, title: true },
  });
  const titleMap = new Map(books.map((b) => [b.eisbn, b.title]));

  const totalPages = Math.max(1, Math.ceil(total / perPage));

  const exportUrl = `/university/stats/export?q=${encodeURIComponent(q)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;

  return (
    <div className="card shadow">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="m-0">eBooks Stats</h5>
          <a className="btn btn-outline-dark btn-sm" href={exportUrl}>
            Export to Excel (CSV)
          </a>
        </div>

        <form className="row g-2 mb-3" method="get">
          <div className="col-md-4">
            <input name="q" defaultValue={q} className="form-control" placeholder="Search IP" />
          </div>
          <div className="col-md-3">
            <input name="from" defaultValue={from} className="form-control" type="date" />
          </div>
          <div className="col-md-3">
            <input name="to" defaultValue={to} className="form-control" type="date" />
          </div>
          <div className="col-md-2">
            <button className="btn form-control btn-dark w-100">Filter</button>
          </div>
        </form>

        <div className="table-responsive">
          <table className="table table-bordered">
            <thead className="table-light">
              <tr>
                <th style={{ width: 70 }}>Serial</th>
                <th>University</th>
                <th>eISBN</th>
                <th>Book Title</th>
                <th>Device</th>
                <th>Browser</th>
                <th>IP Address</th>
                <th style={{ width: 180 }}>Datetime</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={r.id}>
                  <td>{(page - 1) * perPage + idx + 1}</td>
                  <td>{ctx.university!.name}</td>
                  <td>{r.eisbn}</td>
                  <td>{titleMap.get(r.eisbn) || "-"}</td>
                  <td>{r.deviceType || "-"}</td>
                  <td>{r.browserName || "-"}</td>
                  <td>{r.ipAddress}</td>
                  <td>
                    {new Intl.DateTimeFormat("en-GB", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    }).format(r.createdAt)}
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <div className="small text-muted">
            Page {page} of {totalPages} (Total: {total})
          </div>
          <div className="btn-group">
            <Link
              className={`btn btn-outline-dark btn-sm ${page <= 1 ? "disabled" : ""}`}
              href={`/university/stats?q=${encodeURIComponent(q)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&page=${page - 1}`}
            >
              Prev
            </Link>
            <Link
              className={`btn btn-outline-dark btn-sm ${page >= totalPages ? "disabled" : ""}`}
              href={`/university/stats?q=${encodeURIComponent(q)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&page=${page + 1}`}
            >
              Next
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
