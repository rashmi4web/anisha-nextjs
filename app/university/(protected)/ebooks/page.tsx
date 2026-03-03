import Link from "next/link";
import { prisma } from "@/lib/db";
import { resolveUniversityContext } from "@/lib/university-access";

export const runtime = "nodejs";

export default async function UniversityEbooksPage({
  searchParams,
}: {
  searchParams?: { q?: string; subject?: string; page?: string; mode?: string };
}) {
  const ctx = await resolveUniversityContext();
  if (!ctx.university) return null;

  const universityId = ctx.university.id;
  const q = (searchParams?.q || "").trim();
  const subjectSlug = (searchParams?.subject || "").trim();
  const page = Math.max(1, parseInt(searchParams?.page || "1", 10) || 1);
  const perPage = 24;

  const assigned = await prisma.universityBook.findMany({
    where: { universityId },
    select: { eisbn: true },
  });
  const assignedEisbns = assigned.map((x) => x.eisbn);
  if (assignedEisbns.length === 0) {
    return (
      <div className="alert alert-info">
        No eBooks are assigned to your university.
      </div>
    );
  }

  const subjectFilter = subjectSlug
    ? { subject: { slug: subjectSlug } }
    : {};

  const searchFilter = q
    ? {
        OR: [
          { isbn: { contains: q } },
          { eisbn: { contains: q } },
          { title: { contains: q } },
          { authorName: { contains: q } },
        ],
      }
    : {};

  const where = {
    isActive: true,
    eisbn: { in: assignedEisbns },
    ...subjectFilter,
    ...searchFilter,
  } as const;

  const [total, books, subjects] = await Promise.all([
    prisma.book.count({ where }),
    prisma.book.findMany({
      where,
      include: { subject: true },
      orderBy: { title: "asc" },
      skip: (page - 1) * perPage,
      take: perPage,
    }),
    prisma.subject.findMany({
      where: {
        isActive: true,
        books: { some: { isActive: true, eisbn: { in: assignedEisbns } } },
      },
      orderBy: { name: "asc" },
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const mode = (searchParams?.mode || "").toLowerCase();
  const keepMode = mode === "ip" ? "&mode=ip" : "";

  return (
    <div>
      <form className="mb-3" method="get">
        <div className="input-group">
          <input
            name="q"
            defaultValue={q}
            className="form-control"
            placeholder="Search by ISBN, eISBN, Title, Author"
          />
          {subjectSlug && <input type="hidden" name="subject" value={subjectSlug} />}
          {mode === "ip" && <input type="hidden" name="mode" value="ip" />}
          <button className="btn btn-dark">Search</button>
        </div>
      </form>

      <div className="row g-3">
        <div className="col-md-3">
          <div className="card shadow">
            <div className="card-body">
              <div className="fw-bold mb-2">Subjects</div>
              <div className="list-group">
                <Link
                  className={`list-group-item list-group-item-action ${!subjectSlug ? "active" : ""}`}
                  href={`/university/ebooks?${q ? `q=${encodeURIComponent(q)}&` : ""}page=1${keepMode}`}
                >
                  All Subjects
                </Link>

                {subjects.map((s) => (
                  <Link
                    key={s.id}
                    className={`list-group-item list-group-item-action ${subjectSlug === s.slug ? "active" : ""}`}
                    href={`/university/ebooks?subject=${s.slug}${q ? `&q=${encodeURIComponent(q)}` : ""}&page=1${keepMode}`}
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-9">
          <div className="row g-3">
            {books.map((b) => (
              <div key={b.id} className="col-6 col-lg-3">
                <div className="card shadow h-100">
                  {b.imagePath ? (
                    // if you already have image served from /files
                    // store imagePath like "books/images/..jpg"
                    <img
                      src={`/files/${b.imagePath}`}
                      className="card-img-top"
                      alt={b.title}
                      style={{ objectFit: "cover", height: 180 }}
                    />
                  ) : (
                    <div style={{ height: 180 }} className="d-flex align-items-center justify-content-center border-bottom">
                      No Image
                    </div>
                  )}

                  <div className="card-body">
                    <div className="small fw-bold" style={{ minHeight: 44 }}>
                      {b.title}
                    </div>
                  </div>

                  <div className="card-footer bg-white border-0 pb-3">
                    <Link
                      className="btn btn-book-primary w-100 btn-sm"
                      href={`/university/ebooks/read/${b.eisbn}${mode === "ip" ? "?mode=ip" : ""}`}
                    >
                      Read Inside
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="small text-muted">
              Page {page} of {totalPages} (Total: {total})
            </div>

            <div className="btn-group">
              <Link
                className={`btn btn-outline-dark btn-sm ${page <= 1 ? "disabled" : ""}`}
                href={`/university/ebooks?${subjectSlug ? `subject=${subjectSlug}&` : ""}${q ? `q=${encodeURIComponent(q)}&` : ""}page=${page - 1}${keepMode}`}
              >
                Prev
              </Link>
              <Link
                className={`btn btn-outline-dark btn-sm ${page >= totalPages ? "disabled" : ""}`}
                href={`/university/ebooks?${subjectSlug ? `subject=${subjectSlug}&` : ""}${q ? `q=${encodeURIComponent(q)}&` : ""}page=${page + 1}${keepMode}`}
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
