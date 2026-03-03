import Link from "next/link";
import FlashAlert from "@/app/admin/_components/FlashAlert";
import { createDistributorAction } from "../actions";

export const runtime = "nodejs";

export default function NewDistributor({
  searchParams,
}: {
  searchParams: { success?: string; error?: string };
}) {
  return (
    <div className="container-fluid">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="h4 mb-0">Add Distributor</h1>
        <Link href="/admin/distributors" className="btn btn-outline-secondary">
          Back
        </Link>
      </div>

      <FlashAlert success={searchParams.success} error={searchParams.error} />

      <form action={createDistributorAction}>
        <div className="card">
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Name *</label>
              <input name="name" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Email *</label>
              <input name="email" type="email" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone (optional)</label>
              <input name="phone" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea name="address" className="form-control" rows={4} />
            </div>

            <button className="btn btn-primary">Save</button>
          </div>
        </div>
      </form>
    </div>
  );
}
