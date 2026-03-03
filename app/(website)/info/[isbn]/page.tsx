import { prisma } from "@/lib/db";
import Breadcrumbs from "@/components/website/Breadcrumbs";
import Tabs from "./Tabs";
import { getClientIpFromHeaders } from "@/lib/ip";
import { canReadEbookByIp } from "@/lib/web-books";

export const runtime = "nodejs";

export default async function BookDetailsPage({
  params,
}: {
  params: Promise<{ isbn: string }>;
}) {
  const { isbn } = await params;

  const book = await prisma.book.findUnique({
    where: { isbn },
    include: { subject: true, publisher: true },
  });

  if (!book || !book.isActive) {
    return (
      <div className="container py-4">
        <Breadcrumbs items={[{ label: "Books", href: "/books" }, { label: "Book Details" }]} />
        <div className="alert alert-warning">Book not found.</div>
      </div>
    );
  }

  const ip = getClientIpFromHeaders();
  const canRead =
    !!book.eisbn && !!ip ? await canReadEbookByIp(book.eisbn, ip) : false;

  return (
    <div className="max-w-7xl mx-auto sm:px-6 lg:px-0 py-2">
      <Breadcrumbs
        items={[
          { label: "Books", href: "/books" },
          { label: book.title },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-5">
        {/* Left image */}
        <div className="lg:col-span-1">
            {book.imagePath ? (
              <img
                src={`/files/${String(book.imagePath).replace(/^storage\//, "")}`}
                alt={book.title}
                className="img-fluid mx-auto shadow img-thumbnail mb-4"
              />
            ) : (
              <div className="text-muted">No Image</div>
            )}
          
        </div>

        {/* Right details */}
        <div className="lg:col-span-2">
          <h3 className="font-semibold mb-2">{book.title}</h3>
          <p className="text-muted italic mb-4"><b>Author:</b> {book.authorName}</p>

          <div className="list-unstyled mb-4">
            <div className="py-1"><b>Subject:</b> {book.subject?.name || "-"}</div>
            <div className="py-1"><b>Publisher:</b> {book.publisher?.name || "-"}</div>
            <div className="py-1"><b>ISBN:</b> {book.isbn}</div>
            <div className="py-1"><b>EISBN:</b> {book.eisbn}</div>
            {book.publishYear ? <div className="py-1"><b>Publish Year:</b> {book.publishYear}</div> : null}
            {book.language ? <div className="py-1"><b>Language:</b> {book.language}</div> : null}
            {book.pages ? <div className="py-1"><b>Pages:</b> {book.pages}</div> : null}
            {book.binding ? <div className="py-1"><b>Binding:</b> {book.binding}</div> : null}
          </div>

          {canRead ? (
            <a className="btn btn-primary px-5 py-2" href={`/read/${book.eisbn}`}>
              Read eBook
            </a>
          ) : null}

          <Tabs aboutHtml={book.about || ""} contentsHtml={book.contents || ""} />
        </div>
      </div>
    </div>
  );
}
