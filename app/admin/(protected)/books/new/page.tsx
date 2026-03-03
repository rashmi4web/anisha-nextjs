import Link from "next/link";
import { prisma } from "@/lib/db";
import { createBook } from "../actions";
import SelectSearch from "@/components/admin/SelectSearch";
import RichEditor from "@/components/admin/RichEditor";

export const runtime = "nodejs";

export default async function NewBookPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  const error = sp.error ? decodeURIComponent(sp.error) : "";

  const [subjects, publishers] = await Promise.all([
    prisma.subject.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
    prisma.publisher.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
  ]);

  const subjectOptions = subjects.map((s) => ({ value: String(s.id), label: s.name }));
  const publisherOptions = publishers.map((p) => ({ value: String(p.id), label: p.name }));

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="mb-0">Add Book</h4>
        <Link className="btn btn-outline-secondary" href="/admin/books">
          Back
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <div className="card-body">
          <form action={createBook}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Subject</label>
                <SelectSearch
				  name="subject_id"
				  options={subjectOptions}
				  required
				  placeholder="Select Subject"
				/>
              </div>

              <div className="col-md-6">
                <label className="form-label">Publisher</label>
                <SelectSearch
				  name="publisher_id"
				  options={publisherOptions}
				  required
				  placeholder="Select Publisher"
				/>
              </div>

              <div className="col-md-4">
                <label className="form-label">ISBN</label>
                <input name="isbn" className="form-control" required />
              </div>

              <div className="col-md-4">
                <label className="form-label">eISBN</label>
                <input
                  name="eisbn"
                  className="form-control"
                  placeholder="If blank, ISBN will be used"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Year of Publishing</label>
                <input name="publish_year" type="number" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Book Title</label>
                <input name="title" className="form-control" required />
              </div>

              <div className="col-md-6">
                <label className="form-label">Author Name</label>
                <input name="author_name" className="form-control" required />
              </div>

              <div className="col-md-4">
                <label className="form-label">Binding</label>
                <input name="binding" className="form-control" />
              </div>

              <div className="col-md-4">
                <label className="form-label">Language</label>
                <input name="language" className="form-control" />
              </div>

              <div className="col-md-4">
                <label className="form-label">No. of Pages</label>
                <input name="pages" type="number" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">MRP</label>
                <input name="mrp" type="number" step="0.01" min="0" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Discounted Price</label>
                <input
                  name="discounted_price"
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-control"
                />
                <div className="form-text">Must be less than or equal to MRP.</div>
              </div>

              <div className="col-md-6">
                <label className="form-label">Book Image (600×800 pixels)</label>
                <input
                  name="image"
                  type="file"
                  className="form-control"
                  accept=".jpg,.jpeg,.png,.webp,.svg"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">PDF File:</label>
                <input name="pdf" type="file" className="form-control" accept=".pdf" />
              </div>

              <div className="col-md-6">
                <div className="form-check mt-4">
                  <input className="form-check-input" type="checkbox" name="forthcoming" id="forthcoming" />
                  <label className="form-check-label" htmlFor="forthcoming">
                    Forthcoming
                  </label>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-check mt-4">
                  <input className="form-check-input" type="checkbox" name="new_release" id="new_release" />
                  <label className="form-check-label" htmlFor="new_release">
                    New Release
                  </label>
                </div>
              </div>

              <div className="col-12">
                <label className="form-label">About the Book</label>
                <RichEditor name="about" initialValue="" />
              </div>

              <div className="col-12">
                <label className="form-label">Book Content</label>
                <RichEditor name="contents" initialValue="" />
              </div>

              <div className="col-12">
                <h5 className="mt-2">Meta Info</h5>
              </div>

              <div className="col-md-6">
                <label className="form-label">Meta Title</label>
                <input name="meta_title" className="form-control" placeholder="Default: Book Title" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Meta Keywords</label>
                <input name="meta_keywords" className="form-control" />
              </div>

              <div className="col-12">
                <label className="form-label">Meta Description</label>
                <textarea name="meta_description" className="form-control" rows={3}></textarea>
              </div>
            </div>

            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-primary" type="submit">
                Save
              </button>
              <Link className="btn btn-outline-secondary" href="/admin/books">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
