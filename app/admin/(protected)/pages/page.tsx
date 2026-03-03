import Link from "next/link";
import FlashAlert from "@/app/admin/_components/FlashAlert";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

export default async function AdminPagesList({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; error?: string }>;
}) {
  const sp = await searchParams;

  const pages = await prisma.page.findMany({
    orderBy: { id: "asc" },
    select: { id: true, name: true, title: true, updatedAt: true, isActive: true },
  });

  return (
    <div className="container-fluid">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="h4 mb-0">Pages</h1>
      </div>

      <FlashAlert />

      <div className="card">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-striped mb-0">
              <thead>
                <tr>
                  <th style={{ width: 80 }}>#</th>
                  <th>Page</th>
                  <th>Title</th>
                  <th style={{ width: 90 }} className="text-end">
                    Edit
                  </th>
                </tr>
              </thead>
              <tbody>
                {pages.map((p, idx) => (
                  <tr key={p.id}>
                    <td>{idx + 1}</td>
                    <td>{p.name}</td>
                    <td>{p.title}</td>
                    <td className="text-end">
                      <Link
                        className="btn btn-sm btn-outline-primary"
                        href={`/admin/pages/${p.id}/edit`}
                        title="Edit"
                      >
                        <i className="bi bi-pencil" />
                      </Link>
                    </td>
                  </tr>
                ))}
                {pages.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center p-4">
                      No pages found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
