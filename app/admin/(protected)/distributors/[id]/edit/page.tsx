import Link from "next/link";
import FlashAlert from "@/app/admin/_components/FlashAlert";
import { prisma } from "@/lib/db";
import { updateDistributorAction } from "../../actions";

export const runtime = "nodejs";

export default async function EditDistributor(props: any) {
  // ✅ Next.js 16: params/searchParams may be Promises
  const params = await props.params;
  const searchParams = await props.searchParams;

  const id = parseInt(params?.id ?? "", 10);

  if (!id) {
    return (
      <div className="container-fluid">
        <div className="alert alert-danger">Invalid distributor ID.</div>
        <Link href="/admin/distributors" className="btn btn-outline-secondary">
          Back
        </Link>
      </div>
    );
  }

  const row = await prisma.distributor.findUnique({
    where: { id },
  });

  if (!row) {
    return (
      <div className="container-fluid">
        <div className="alert alert-danger">Distributor not found.</div>
        <Link href="/admin/distributors" className="btn btn-outline-secondary">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="h4 mb-0">Edit Distributor</h1>
        <Link href="/admin/distributors" className="btn btn-outline-secondary">
          Back
        </Link>
      </div>

      <FlashAlert
        success={searchParams?.success}
        error={searchParams?.error}
      />

      <form action={updateDistributorAction}>
        <input type="hidden" name="id" value={row.id} />

        <div className="card">
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Name *</label>
              <input
                name="name"
                defaultValue={row.name}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email *</label>
              <input
                name="email"
                type="email"
                defaultValue={row.email}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone (optional)</label>
              <input
                name="phone"
                defaultValue={row.phone || ""}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                name="address"
                defaultValue={row.address || ""}
                className="form-control"
                rows={4}
              />
            </div>

            <button className="btn btn-primary">Update</button>
          </div>
        </div>
      </form>
    </div>
  );
}
