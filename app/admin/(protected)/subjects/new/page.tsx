import Link from "next/link";
import { createSubject } from "../actions";

export const runtime = "nodejs";

export default async function NewSubjectPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;

  const error = sp.error ? decodeURIComponent(sp.error) : "";

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Add Subject</h4>
        <Link className="btn btn-outline-secondary" href="/admin/subjects">
          Back
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <div className="card-body">
          <form action={createSubject}>
            <div className="mb-3">
              <label className="form-label">Subject Name</label>
              <input
                name="name"
                className="form-control"
                placeholder="Enter subject name"
                required
                maxLength={190}
              />

            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Save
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
