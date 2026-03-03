import { prisma } from "@/lib/db";
import Breadcrumbs from "@/components/website/Breadcrumbs";
import Pagination from "@/components/website/Pagination";
import { getAllActiveSubjects } from "@/lib/web-books";

export const runtime = "nodejs";

function toInt(v: any, def = 1) {
  const n = parseInt(String(v || ""), 10);
  return Number.isFinite(n) && n > 0 ? n : def;
}

export default async function BooksPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const page = toInt(sp.page, 1);
  const q = (sp.q || "").trim();

  const perPage = 12;
  const skip = (page - 1) * perPage;

  const subjects = await getAllActiveSubjects();

  const where: any = { isActive: true };

  if (q) {
    where.OR = [
      { title: { contains: q } },
      { authorName: { contains: q } },
      { about: { contains: q } },
      { contents: { contains: q } },
      { subject: { name: { contains: q } } },
    ];
  }

  const [total, rows] = await Promise.all([
    prisma.book.count({ where }),
    prisma.book.findMany({
      where,
      include: { subject: true },
      orderBy: { createdAt: "desc" },
      skip,
      take: perPage,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const startNo = total === 0 ? 0 : skip + 1;
  const endNo = Math.min(skip + perPage, total);
  const extraQuery = q ? `&q=${encodeURIComponent(q)}` : "";

  return (
    <div className="max-w-7xl mx-auto bgtexture">
      
      <Breadcrumbs items={[{ label: "Books" }]} />

      <div className="max-w-7xl mx-auto">
        <div className="md:flex gap-3">
          {/* LEFT (cols-3) */}
          <div className="mt-4 border bg-white ps-3 pe-5 rounded-md">
            <div className="rounded p-3">
              <h4 className="h2-custom h2-custom-left my-4">Subjects</h4>
              <ul className="bg-white text-sm text-gray-600 listBullet ps-0">
                <li>
                  <a className="nav-link hover:text-[#00B2FF] cursor-pointer transition fw-semibold" href="/books">
                    All Books
                  </a>
                </li>
                {subjects.map((s) => (
                  <li key={s.id}>
                    <a className="nav-link hover:text-[#00B2FF] cursor-pointer transition" href={`/subject/${s.slug}`}>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT (cols-9) */}
          <div className="col-md-9 ms-auto mt-md-4">
            {/* TOP ROW: showing + pagination */}
            <div className="md:flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
              <div className="text-muted">
                Showing <b>{startNo}-{endNo}</b> of <b>{total}</b> books
                {q ? (
                  <>
                    {" "}for <b>{q}</b>
                  </>
                ) : null}
              </div>

              <Pagination baseUrl="/books" page={page} totalPages={totalPages} extraQuery={extraQuery} />
            </div>

            {/* Books grid: 3 per row */}
            {rows.length === 0 ? (
              <div className="alert alert-warning">No books found.</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5 text-center">
                {rows.map((b) => (
                  <div key={b.id} className="bookcoverbx rounded transition">
                    <div className="h-100">
                      {b.imagePath ? (
                        // Your /files route serves storage/* already
                        <img
                          src={`/files/${String(b.imagePath).replace(/^storage\//, "")}`}
                          className="card-img-top"
                          alt={b.title}
                          height={'100%'}
                          width={'100%'}
                        />
                      ) : (
                        <div style={{height: "300px"}} className="bg-white shadow border flex rounded transition align-items-center justify-content-center">
                          <span className="text-muted">No Image</span>
                        </div>
                      )}

                      <div className="my-4 flex-column">
                        <div className="mt-1 min-h-[80px] fw-semibold">{b.title}</div>
                        
                        <a className="btn btn-book-primary mt-2" href={`/info/${b.isbn}`}>
                           View Details
                        </a>
                        
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* BOTTOM pagination */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-4">
              <div className="text-muted">
                Showing <b>{startNo}-{endNo}</b> of <b>{total}</b> books
                {q ? (
                  <>
                    {" "}for <b>{q}</b>
                  </>
                ) : null}
              </div>
              <Pagination baseUrl="/books" page={page} totalPages={totalPages} extraQuery={extraQuery} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
