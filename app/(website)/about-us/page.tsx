import { getPageById } from "@/lib/site";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/website/Breadcrumbs";

export const runtime = "nodejs";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageById(2);
  return {
    title: page?.metaTitle || page?.title || "About us",
    description: page?.metaDescription || undefined,
    keywords: page?.metaKeywords || undefined,
  };
}

export default async function AboutUsPage() {
  const page = await getPageById(2);

  if (!page || !page.isActive) {
    return (
      <>
        <div className="max-w-7xl mx-auto pb-4 bgtexture">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="innerheader rounded-md py-4">
              <h1 className="m-0 text-center text-light">About Us</h1>
          </div>
        
          <h2 className="h2-custom h2-custom-left text-lg font-semibold tracking-wide mb-3">
            About Anisha Publications
          </h2>
          <div className="card p-5">
            <p>Page not available.</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
    <div className="max-w-7xl mx-auto pb-4">
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <div className="innerheader rounded-md py-4">
          <h1 className="m-0 text-center text-light">{page.title}</h1>
      </div>
    
      <div className="mx-auto bgtexture py-4">
        <div className="card p-5" dangerouslySetInnerHTML={{ __html: page.contents || "" }} />
      </div>
    </div>
    </>
  );
}
