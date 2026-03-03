import Link from "next/link";
import { prisma } from "@/lib/db";
import FlashAlert from "@/app/admin/_components/FlashAlert";
import { updatePageAction } from "../../actions";
import RichEditor from "@/components/admin/RichEditor"; // adjust if your path differs

export const runtime = "nodejs";

export default async function EditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id?: string }>;
  searchParams: Promise<{ success?: string; error?: string }>;
}) {
  const p = await params;
  const sp = await searchParams;

  const id = parseInt(p?.id ?? "", 10);

  if (!id) {
    return (
      <div className="container-fluid">
        <div className="alert alert-danger">Invalid page ID.</div>
        <Link href="/admin/pages" className="btn btn-outline-secondary">
          Back
        </Link>
      </div>
    );
  }

  const page = await prisma.page.findUnique({
    where: { id },
  });

  if (!page) {
    return (
      <div className="container-fluid">
        <div className="alert alert-danger">Page not found.</div>
        <Link href="/admin/pages" className="btn btn-outline-secondary">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h1 className="h4 mb-1">Edit Page</h1>
          <div className="text-muted">{page.name}</div>
        </div>

        <Link href="/admin/pages" className="btn btn-outline-secondary">
          Back
        </Link>
      </div>

      <form action={updatePageAction}>
        <input type="hidden" name="id" value={page.id} />

        <div className="card mb-3">
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Title *</label>
              <input
                name="title"
                defaultValue={page.title}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Contents</label>
              <RichEditor name="contents" initialValue={page.contents || ""} />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">SEO</div>
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Meta Title</label>
              <input
                name="metaTitle"
                defaultValue={page.metaTitle || ""}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Meta Description</label>
              <textarea
                name="metaDescription"
                defaultValue={page.metaDescription || ""}
                className="form-control"
                rows={3}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Meta Keywords</label>
              <textarea
                name="metaKeywords"
                defaultValue={page.metaKeywords || ""}
                className="form-control"
                rows={2}
              />
            </div>

            <button className="btn btn-primary">Save</button>
          </div>
        </div>
      </form>
    </div>
  );
}
