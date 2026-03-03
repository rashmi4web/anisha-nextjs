import { getPageById } from "@/lib/site";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/website/Breadcrumbs";

export const runtime = "nodejs";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageById(5);
  return {
    title: page?.metaTitle || page?.title || "Terms & Conditions",
    description: page?.metaDescription || undefined,
    keywords: page?.metaKeywords || undefined,
  };
}

export default async function TermsPage() {
  const page = await getPageById(5);

  if (!page || !page.isActive) {
    return (
      <div className="max-w-7xl mx-auto pb-4 bgtexture">
            <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
            <div className="innerheader text-center rounded-md py-4">
              <h1 className="h3">Terms & Conditions</h1>
            </div>
            <div className="alert alert-warning mt-3">Page not available.</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto pb-4 bgtexture">
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
      <div className="innerheader text-center rounded-md py-4">
        <h1 className="h3">{page.title}</h1>
      </div>
      <div className="mx-auto bgtexture py-4">
        <div className="card p-5" dangerouslySetInnerHTML={{ __html: page.contents || "" }} />
      </div>
    </div>
  );
}
