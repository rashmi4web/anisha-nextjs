import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { getPageById } from "@/lib/site";
import Breadcrumbs from "@/components/website/Breadcrumbs";

export const runtime = "nodejs";

function toInt(v: any, def = 1) {
  const n = parseInt(String(v || ""), 10);
  return Number.isFinite(n) && n > 0 ? n : def;
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageById(4);
  return {
    title: page?.metaTitle || page?.title || "Distributors",
    description: page?.metaDescription || undefined,
    keywords: page?.metaKeywords || undefined,
  };
}

export default async function DistributorsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const pageNo = toInt(sp.page, 1);
  const perPage = 18;
  const skip = (pageNo - 1) * perPage;

  const pageInfo = await getPageById(4);

  const [total, rows] = await Promise.all([
    prisma.distributor.count({ where: { isActive: true } }),
    prisma.distributor.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      skip,
      take: perPage,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / perPage));

  return (
    <div className="max-w-7xl mx-auto bgtexture">
          
      <Breadcrumbs items={[{ label: "Books" }]} />

      <div className="innerheader text-center rounded-md mb-4 py-4">
        <h1 className="h3">{pageInfo?.title || "Distributors"}</h1>
      </div>
      

      {pageInfo?.contents ? (
        <div className="mb-4" dangerouslySetInnerHTML={{ __html: pageInfo.contents }} />
      ) : null}

      {rows.length === 0 ? (
        <div className="alert alert-warning">No distributors found.</div>
      ) : (
        <div className="row g-3">
          {rows.map((d) => (
            <div className="col-12 col-md-4" key={d.id}>
              <div className="card h-100">
                <div className="card-body">
                  <h4 className="fw-bold">{d.name}</h4>
                  {d.address ? (
                    <p className="mt-2" dangerouslySetInnerHTML={{ __html: d.address }} />
                  ) : null}
                    <div className="mt-2">
                      <div className="flex align-items-center"><i className="bi bi-envelope text-xl me-2"></i> {d.email}</div>
                      {d.phone ? <div className="flex align-items-center"><i className="bi bi-telephone text-xl me-2"></i> {d.phone}</div> : null}
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 ? (
        <nav className="mt-4">
          <ul className="pagination justify-content-center flex-wrap">
            <li className={`page-item ${pageNo <= 1 ? "disabled" : ""}`}>
              <a className="page-link" href={`/distributors?page=${pageNo - 1}`}>
                Previous
              </a>
            </li>

            {Array.from({ length: totalPages }).slice(0, 200).map((_, i) => {
              const p = i + 1;
              return (
                <li key={p} className={`page-item ${p === pageNo ? "active" : ""}`}>
                  <a className="page-link" href={`/distributors?page=${p}`}>
                    {p}
                  </a>
                </li>
              );
            })}

            <li className={`page-item ${pageNo >= totalPages ? "disabled" : ""}`}>
              <a className="page-link" href={`/distributors?page=${pageNo + 1}`}>
                Next
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
