import { prisma } from "@/lib/db";
import { deleteCatalogue, saveSettings, uploadCatalogue } from "./actions";
import DeleteCatalogueForm from "./_components/DeleteCatalogueForm";

export const runtime = "nodejs";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const success = sp.success ? decodeURIComponent(sp.success) : "";
  const error = sp.error ? decodeURIComponent(sp.error) : "";

  const settings = await prisma.siteSetting.findFirst();

  return (
    <div className="container-fluid">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="mb-0">Settings</h3>
      </div>
      
      {success ? (
        <div className="alert alert-success">{success}</div>
      ) : null}

      {error ? (
        <div className="alert alert-danger">{error}</div>
      ) : null}


      <div className="card mb-3">
        <div className="card-body">
          <form action={saveSettings} className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Company Name *</label>
              <input
                name="companyName"
                className="form-control"
                defaultValue={settings?.companyName || ""}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Contact Number</label>
              <input
                name="contactNumber"
                className="form-control"
                defaultValue={settings?.contactNumber || ""}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email Address</label>
              <input
                name="emailAddress"
                type="email"
                className="form-control"
                defaultValue={settings?.emailAddress || ""}
              />
            </div>

            <div className="col-12">
              <label className="form-label">Address</label>
              <textarea
                name="address"
                className="form-control"
                rows={3}
                defaultValue={settings?.address || ""}
              />
            </div>

            <div className="col-12">
              <label className="form-label">Location Map (Google iframe code)</label>
              <textarea
                name="locationMap"
                className="form-control"
                rows={4}
                placeholder='<iframe src="..."></iframe>'
                defaultValue={settings?.locationMap || ""}
              />
              <div className="form-text">Optional</div>
            </div>

            <div className="col-md-6">
              <label className="form-label">Facebook URL</label>
              <input name="facebookUrl" className="form-control" defaultValue={settings?.facebookUrl || ""} />
            </div>

            <div className="col-md-6">
              <label className="form-label">X URL</label>
              <input name="xUrl" className="form-control" defaultValue={settings?.xUrl || ""} />
            </div>

            <div className="col-md-6">
              <label className="form-label">Instagram URL</label>
              <input
                name="instagramUrl"
                className="form-control"
                defaultValue={settings?.instagramUrl || ""}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">LinkedIn URL</label>
              <input
                name="linkedInUrl"
                className="form-control"
                defaultValue={settings?.linkedInUrl || ""}
              />
            </div>

            <div className="col-12">
              <button className="btn btn-primary">Save Settings</button>
            </div>
          </form>
        </div>
      </div>

      {/* Catalogue upload */}
      <div className="card">
        <div className="card-body">
          <h5 className="mb-3">Catalogue Upload (PDF / Excel)</h5>

          <form action={uploadCatalogue} className="row g-2 align-items-end">
            <div className="col-md-6">
              <label className="form-label">Upload Catalogue</label>
              <input
                type="file"
                name="catalogue"
                className="form-control"
                accept=".pdf,.xls,.xlsx,.csv"
                required
              />
            </div>
            <div className="col-md-3">
              <button className="btn btn-success w-100" type="submit">
                Upload
              </button>
            </div>
          </form>

          <hr />

          <div className="d-flex align-items-center justify-content-between">
	  <div>
	    <b>Catalogue:</b>{" "}
	    {settings?.cataloguePath ? (
	      <a className="btn btn-outline-primary btn-sm ms-2" href="/api/files/catalogue">
		Download Catalogue
	      </a>
	    ) : (
	      <span className="text-muted ms-2">No file uploaded</span>
	    )}
	  </div>

	  {settings?.cataloguePath ? <DeleteCatalogueForm /> : null}
	</div>
        </div>
      </div>
    </div>
  );
}
