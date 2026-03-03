import Link from "next/link";
import { prisma } from "@/lib/db";
import { updatePublisher } from "../../actions";
import { notFound } from "next/navigation";

export const runtime = "nodejs";

export default async function EditPublisherPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;

  const publisherId = Number(id);
  if (!Number.isFinite(publisherId)) return notFound();

  const publisher = await prisma.publisher.findUnique({
    where: { id: publisherId },
    select: { id: true, name: true },
  });

  if (!publisher) return notFound();

  const error = sp.error ? decodeURIComponent(sp.error) : "";

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Edit Publisher</h4>
        <Link className="btn btn-outline-secondary" href="/admin/publishers">
          Back
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <div className="card-body">
          <form
            action={async (formData) => {
              "use server";
              await updatePublisher(publisher.id, formData);
            }}
          >
            <div className="mb-3">
              <label className="form-label">Publisher Name</label>
              <input
                name="name"
                className="form-control"
                defaultValue={publisher.name}
                required
                maxLength={190}
              />
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Update
              </button>
              <Link className="btn btn-outline-secondary" href="/admin/publishers">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
