import Link from "next/link";
import { prisma } from "@/lib/db";
import ConfirmSubmitButton from "@/components/admin/ConfirmSubmitButton";
import { deleteBook } from "./actions";

export const runtime = "nodejs";

export default async function BooksPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    q?: string;
    subject?: string;
    type?: string; // all | new | forthcoming
    success?: string;
    error?: string;
  }>;
}) {
  const sp = await searchParams;

  const q = (sp.q || "").trim();
  const subject = (sp.subject || "").trim();
  const type = (sp.type || "all").trim();
  const page = Math.max(parseInt(sp.page || "1", 10), 1);

  const success = sp.success ? decodeURIComponent(sp.success) : "";
  const error = sp.error ? decodeURIComponent(sp.error) : "";

  const take = 50;
  const skip = (page - 1) * take;

  const subjects = await prisma.subject.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  const where: any = {
    isActive: true,
    ...(q ? { title: { contains: q } } : {}),
    ...(subject ? { subjectId: Number(subject) } : {}),
  };

  if (type === "new") where.newRelease = true;
  if (type === "forthcoming") where.forthcoming = true;

  const [total, rows] = await Promise.all([
    prisma.book.count({ where }),
    prisma.book.findMany({
      where,
      orderBy: { id: "desc" },
      skip,
      take,
      select: {
        id: true,
        title: true,
        isbn: true,
        eisbn: true,
        newRelease: true,
        forthcoming: true,
        subject: { select: { name: true } },
        publisher: { select: { name: true } },
      },
    }),
  ]);

  const totalPages = Math.max(Math.ceil(total / take), 1);

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Manage Books</h4>
        <Link className="btn btn-primary" href="/admin/books/new">
          Add Book
        </Link>
      </div>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form className="card card-body mb-3" method="get">
        <div className="row g-2 align-items-center">
          <div className="col-md-3">
            <label className="form-label mb-1">Subject</label>
            <select name="subject" defaultValue={subject} className="form-select">
              <option value="">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={String(s.id)}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label mb-1">Filter</label>
            <select name="type" defaultValue={type} className="form-select">
              <option value="all">Show All</option>
              <option value="new">New release</option>
              <option value="forthcoming">Forthcoming</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label mb-1">Search</label>
            <input
              name="q"
              defaultValue={q}
              className="form-control"
              placeholder="Search by book title..."
            />
          </div>

          <div className="col-md-3 d-flex gap-2 align-items-end">
            <button className="btn btn-dark w-50" type="submit">
              Search
            </button>
            <Link className="btn btn-outline-secondary w-50" href="/admin/books">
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
                <th>Title</th>
                <th>Subject</th>
                <th>Publisher</th>
                <th>ISBN</th>
                <th style={{ width: 140 }}>Flags</th>
                <th style={{ width: 240 }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((r, idx) => (
                <tr key={r.id}>
                  <td>{skip + idx + 1}</td>
                  <td className="fw-semibold">{r.title}</td>
                  <td>{r.subject?.name || "-"}</td>
                  <td>{r.publisher?.name || "-"}</td>
                  <td>{r.isbn}</td>
                  <td>
                    {r.newRelease && <span className="badge text-bg-success me-1">New</span>}
                    {r.forthcoming && <span className="badge text-bg-warning">Forthcoming</span>}
                    {!r.newRelease && !r.forthcoming && <span className="text-muted">-</span>}
                  </td>
                  <td className="d-flex gap-2">
                    <Link className="btn btn-sm btn-outline-primary" href={`/admin/books/${r.id}/edit`}>
                      Edit
                    </Link>

                    <form
                      action={async () => {
                        "use server";
                        await deleteBook(r.id);
                      }}
                    >
                      <ConfirmSubmitButton message="Are you sure you want to delete this book?" />
                    </form>
                  </td>
                </tr>
              ))}

              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-muted py-4">
                    No books found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card-body d-flex justify-content-between align-items-center">
          <div className="small text-muted">Showing {rows.length} of {total}</div>

          <div className="d-flex gap-2">
            <Link
              className={`btn btn-sm btn-outline-secondary ${page <= 1 ? "disabled" : ""}`}
              href={`/admin/books?page=${page - 1}&q=${encodeURIComponent(q)}&subject=${encodeURIComponent(
                subject
              )}&type=${encodeURIComponent(type)}`}
            >
              Prev
            </Link>

            <span className="align-self-center small">
              Page {page} / {totalPages}
            </span>

            <Link
              className={`btn btn-sm btn-outline-secondary ${page >= totalPages ? "disabled" : ""}`}
              href={`/admin/books?page=${page + 1}&q=${encodeURIComponent(q)}&subject=${encodeURIComponent(
                subject
              )}&type=${encodeURIComponent(type)}`}
            >
              Next
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
