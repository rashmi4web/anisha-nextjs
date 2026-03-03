import { prisma } from "@/lib/db";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { getClientIpFromHeaders } from "@/lib/ip";
import { canReadEbookByIp } from "@/lib/web-books";

export const runtime = "nodejs";

export default async function ReadEbookPage({
  params,
}: {
  params: Promise<{ eisbn: string }>;
}) {
  const { eisbn } = await params;

  const book = await prisma.book.findFirst({
    where: { eisbn, isActive: true },
    select: { title: true, eisbn: true },
  });

  if (!book) {
    return (
      <div className="container py-4">
        <Breadcrumbs items={[{ label: "Books", href: "/books" }, { label: "Read eBook" }]} />
        <div className="alert alert-warning">eBook not found.</div>
      </div>
    );
  }

  const ip = getClientIpFromHeaders();
  const allowed = await canReadEbookByIp(eisbn, ip);

  if (!allowed) {
    return (
      <div className="container py-4">
        <Breadcrumbs items={[{ label: "Books", href: "/books" }, { label: book.title }]} />
        <div className="alert alert-danger">Access denied.</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <Breadcrumbs
        items={[
          { label: "Books", href: "/books" },
          { label: book.title, href: `/info/${encodeURIComponent(book.eisbn)}` as any },
          { label: "Read eBook" },
        ]}
      />

      <h1 className="h5 mb-2">{book.title}</h1>
      <div className="text-muted mb-3">EISBN: <b>{book.eisbn}</b></div>

      <div className="border rounded overflow-hidden" style={{ height: "80vh" }}>
        <iframe
          src={`/api/ebook/${encodeURIComponent(book.eisbn)}/stream`}
          style={{ width: "100%", height: "100%", border: "0" }}
          title="eBook Reader"
        />
      </div>
    </div>
  );
}
