import Link from "next/link";
import { prisma } from "@/lib/db";
import { updateSubject } from "../../actions";
import { notFound } from "next/navigation";

export const runtime = "nodejs";

export default async function EditSubjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;

  const subjectId = Number(id);
  if (!Number.isFinite(subjectId)) return notFound();

  const subject = await prisma.subject.findUnique({
    where: { id: subjectId },
    select: { id: true, name: true },
  });

  if (!subject) return notFound();

  const error = sp.error ? decodeURIComponent(sp.error) : "";

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Edit Subject</h4>
        <Link className="btn btn-outline-secondary" href="/admin/subjects">
          Back
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <div className="card-body">
          <form
            action={async (formData) => {
              "use server";
              await updateSubject(subject.id, formData);
            }}
          >
            <div className="mb-3">
              <label className="form-label">Subject Name</label>
              <input
                name="name"
                className="form-control"
                defaultValue={subject.name}
                required
                maxLength={190}
              />
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Update
              </button>
              <Link className="btn btn-outline-secondary" href="/admin/subjects">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}