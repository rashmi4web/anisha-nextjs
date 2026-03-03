import Link from "next/link";
import { createPublisher } from "../actions";

export const runtime = "nodejs";

export default async function NewPublisherPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  const error = sp.error ? decodeURIComponent(sp.error) : "";

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Add Publisher</h4>
        <Link className="btn btn-outline-secondary" href="/admin/publishers">
          Back
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <div className="card-body">
          <form action={createPublisher}>
            <div className="mb-3">
              <label className="form-label">Publisher Name</label>
              <input
                name="name"
                className="form-control"
                placeholder="Enter publisher name"
                required
                maxLength={190}
              />
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Save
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
