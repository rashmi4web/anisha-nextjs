import { getSiteSetting } from "@/lib/site";
import ContactForm from "./ui";
import Breadcrumbs from "@/components/website/Breadcrumbs";

export const runtime = "nodejs";

export default async function ContactUsPage() {
  const setting = await getSiteSetting();

  return (
    <div className="max-w-7xl mx-auto pb-4 bgtexture">

      <Breadcrumbs items={[{ label: "Contact Us" }]} />
      <div className="innerheader rounded-md text-center mb-4 py-4">
        <h1 className="h3">Contact us</h1>
      </div>
  

      <div className="row g-4">
        {/* LEFT COLUMN */}
        <div className="col-12 col-md-6">
          <div className="card border p-5 rounded">
            <h2 className="h5 mb-3">Contact Information</h2>

            <div className="mb-3">
              <div className="fw-semibold">{setting?.companyName || "Anisha Publications"}</div>
              {setting?.address ? (
                <div className="small mt-1" dangerouslySetInnerHTML={{ __html: setting.address }} />
              ) : (
                <div className="small text-muted mt-1">Address not set in Settings.</div>
              )}
            </div>

            <div className="mb-2">
              <b>Phone:</b> {setting?.contactNumber || "-"}
            </div>
            <div className="mb-3">
              <b>Email:</b> {setting?.emailAddress || "-"}
            </div>

            <div className="mt-3">
              <h3 className="h6">Google map</h3>
              {setting?.locationMap ? (
                <div
                  className="ratio ratio-16x9 border"
                  dangerouslySetInnerHTML={{ __html: setting.locationMap }}
                />
              ) : (
                <div className="small text-muted">Map iframe is not set in Settings.</div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-12 col-md-6">
          <div className="card p-5 rounded">
            <h2 className="h5 mb-3">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
