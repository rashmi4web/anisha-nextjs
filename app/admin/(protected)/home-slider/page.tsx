import path from "path";
import fs from "fs";
import { prisma } from "@/lib/db";
import { uploadSliderImage, moveSliderDown, moveSliderUp } from "./actions";
import DeleteSliderForm from "./_components/DeleteSliderForm";

export const runtime = "nodejs";

const PAGE_SIZE = 50;

function toDataUrl(fileAbsPath: string) {
  const buf = fs.readFileSync(fileAbsPath);
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

export default async function AdminHomeSliderPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; success?: string; error?: string }>;
}) {
  const sp = await searchParams;

  const page = Math.max(1, parseInt(sp.page || "1", 10) || 1);
  const success = sp.success ? decodeURIComponent(sp.success) : "";
  const error = sp.error ? decodeURIComponent(sp.error) : "";

  const total = await prisma.homeSlider.count();
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const rows = await prisma.homeSlider.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });

  return (
    <div className="container-fluid">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="mb-0">Home Slider</h3>
      </div>

      {success ? <div className="alert alert-success">{success}</div> : null}
      {error ? <div className="alert alert-danger">{error}</div> : null}

      {/* Upload */}
      <div className="card mb-3">
        <div className="card-body">
          <form action={uploadSliderImage} className="row g-2 align-items-end">
            <div className="col-md-6">
              <label className="form-label">Upload Slider Image (1385x400)</label>
              <input
                type="file"
                name="image"
                className="form-control"
                accept="image/jpeg,image/png,image/webp"
                required
              />
              <div className="form-text">
                Image will be resized to <b>1385x400</b>.
              </div>
            </div>
            <div className="col-md-3">
              <button className="btn btn-primary w-100" type="submit">
                Upload
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Listing */}
      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-light">
                <tr>
                  <th style={{ width: 70 }}>S.No</th>
                  <th>Image</th>
                  <th style={{ width: 160 }}>Sequence</th>
                  <th style={{ width: 160 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-4">
                      No slider images found.
                    </td>
                  </tr>
                ) : (
                  rows.map((r, idx) => {
                    const sn = (page - 1) * PAGE_SIZE + idx + 1;
                    const abs = path.join(process.cwd(), r.imagePath);
                    const preview = fs.existsSync(abs) ? toDataUrl(abs) : "";

                    return (
                      <tr key={r.id}>
                        <td>{sn}</td>
                        <td>
                          {preview ? (
                            <img
                              src={preview}
                              alt="slider"
                              style={{ width: 340, height: 98, objectFit: "cover" }}
                              className="border"
                            />
                          ) : (
                            <span className="text-danger">File missing</span>
                          )}
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <form action={moveSliderUp}>
                              <input type="hidden" name="id" value={r.id} />
                              <button type="submit" className="btn btn-outline-secondary btn-sm">
                                ↑ Up
                              </button>
                            </form>

                            <form action={moveSliderDown}>
                              <input type="hidden" name="id" value={r.id} />
                              <button type="submit" className="btn btn-outline-secondary btn-sm">
                                ↓ Down
                              </button>
                            </form>
                          </div>
                        </td>
                        <td>
                          <DeleteSliderForm id={r.id} />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div>
              Showing <b>{rows.length}</b> of <b>{total}</b>
            </div>
            <div className="d-flex gap-2">
              <a
                className={`btn btn-outline-secondary btn-sm ${page <= 1 ? "disabled" : ""}`}
                href={`/admin/home-slider?page=${page - 1}`}
              >
                Prev
              </a>
              <span className="btn btn-light btn-sm border">
                Page {page} / {totalPages}
              </span>
              <a
                className={`btn btn-outline-secondary btn-sm ${
                  page >= totalPages ? "disabled" : ""
                }`}
                href={`/admin/home-slider?page=${page + 1}`}
              >
                Next
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
