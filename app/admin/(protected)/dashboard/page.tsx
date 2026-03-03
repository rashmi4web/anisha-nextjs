import Link from "next/link";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

export default async function AdminDashboardPage() {
  const [subjects, publishers, books] = await Promise.all([
    prisma.subject.count({ where: { isActive: true } }),
    prisma.publisher.count({ where: { isActive: true } }),
    prisma.book.count({ where: { isActive: true } }),
  ]);

  const cards = [
    { title: "Subjects", count: subjects, href: "/admin/subjects" },
    { title: "Publishers", count: publishers, href: "/admin/publishers" },
    { title: "Books", count: books, href: "/admin/books" },
  ];

  return (
    <div>
      <h4 className="mb-3">Dashboard</h4>

      <div className="row g-3">
        {cards.map((c) => (
          <div className="col-md-4" key={c.title}>
            <Link href={c.href} className="text-decoration-none">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="text-muted small">{c.title}</div>
                  <div className="fs-3 fw-bold">{c.count}</div>
                  <div className="text-muted">{c.count} {c.title}</div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
