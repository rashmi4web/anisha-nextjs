import type { Metadata } from "next";
import { getSiteSetting } from "@/lib/site";
import Breadcrumbs from "@/components/website/Breadcrumbs";

export const runtime = "nodejs";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Catalogue - Inhouse Publications",
  };
}

export default async function CataloguePage() {
  const setting = await getSiteSetting();

  return (
    <div className="max-w-7xl mx-auto pb-4 bgtexture">
      <Breadcrumbs items={[{ label: "Catalogue" }]} />
        <div className="innerheader text-center rounded-md py-4">
          <h1 className="h3">Catalogue</h1>

            {!setting?.cataloguePath ? (
              <div className="alert alert-warning">Catalogue not uploaded yet.</div>
            ) : (
              <a className="btn btn-book-primary mt-2" href="/api/catalogue">
                Download Catalogue
              </a>
            )}
        </div>
    </div>
  );
}
