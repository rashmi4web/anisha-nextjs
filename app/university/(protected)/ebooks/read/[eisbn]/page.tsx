import { prisma } from "@/lib/db";
import { resolveUniversityContext } from "@/lib/university-access";
import { signPdfToken } from "@/lib/pdf-token";

export const runtime = "nodejs";

export default async function UniversityReadPage({
  params,
  searchParams,
}: {
  params: { eisbn: string };
  searchParams?: { mode?: string };
}) {
  const ctx = await resolveUniversityContext();
  if (!ctx.university) return null;

  const eisbn = params.eisbn;
  const universityId = ctx.university.id;

  const assigned = await prisma.universityBook.findUnique({
    where: { universityId_eisbn: { universityId, eisbn } },
  });
  if (!assigned) {
    return <div className="alert alert-danger">This eBook is not assigned to your university.</div>;
  }

  const book = await prisma.book.findUnique({ where: { eisbn } });
  if (!book?.pdfPath) {
    return <div className="alert alert-danger">PDF not available.</div>;
  }

  const mode = (searchParams?.mode || "").toLowerCase();
  const tokenMode = mode === "ip" ? "IP" : "LOGIN";

  // 2 minutes token is enough for iframe open; refresh page will generate new
  const token = signPdfToken({ universityId, eisbn, mode: tokenMode }, 120);

  const pdfUrl = `/files/${book.pdfPath}?token=${encodeURIComponent(token)}`;

  return (
    <div className="card shadow">
      <div className="card-body">
        <h5 className="mb-3">{book.title}</h5>
        <iframe
          src={pdfUrl}
          style={{ width: "100%", height: "80vh", border: "1px solid #000" }}
        />
      </div>
    </div>
  );
}
