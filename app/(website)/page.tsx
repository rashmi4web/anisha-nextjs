import type { Metadata } from "next";
import { prisma } from "@/lib/db";

import HomeSlider from "@/components/website/HomeSlider";
import BookRail from "@/components/website/BookRail";

export const runtime = "nodejs";

const HOME_KEY = "home";

function siteUrl(path = "/") {
  // Put your real domain later, for local it will still work
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return new URL(path, base);
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await prisma.page.findFirst({
    where: { key: HOME_KEY, isActive: true },
    select: {
      title: true,
      metaTitle: true,
      metaDescription: true,
      metaKeywords: true,
    },
  });

  const title = page?.metaTitle || page?.title || "Anisha Publications";
  const description = page?.metaDescription || "Anisha Publications";

  return {
    title,
    description,
    keywords: page?.metaKeywords || undefined,
    alternates: {
      canonical: siteUrl("/").toString(),
    },
  };
}

export default async function HomePage() {
  const slides = await prisma.homeSlider.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { id: "desc" }],
  });

  const newReleases = await prisma.book.findMany({
    where: { isActive: true, newRelease: true },
    select: { id: true, title: true, eisbn: true, imagePath: true },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const forthcoming = await prisma.book.findMany({
    where: { isActive: true, forthcoming: true },
    select: { id: true, title: true, eisbn: true, imagePath: true },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const intro = await prisma.page.findFirst({
    where: { key: HOME_KEY, isActive: true },
    select: { title: true, contents: true },
  });

  return (
    <>
      {/* 1) Slider */}
      <HomeSlider slides={slides} />

      <section className="max-w-7xl mx-auto py-12">

        <div className="text-center md:-mb-12">
          <h2 className="h2-custom text-lg font-semibold uppercase tracking-wide">
            New Release Books
          </h2>
        </div>
        {/* 2) New releases */}
        <BookRail title="" books={newReleases} />
      </section>

      {/* 3) Intro (static image right) */}
      <section className="welcomebg mb-5">
        <div className="max-w-7xl mx-auto py-5">
          <div className="row">
            
            <div className="col-md-8 col-12">
              <h2 className="h4">{intro?.title || "Welcome to Anisha Publications"}</h2>
              {intro?.contents ? (
                <div dangerouslySetInnerHTML={{ __html: intro.contents }} />
              ) : (
                <p className="text-muted m-0">No introduction content found.</p>
              )}
            </div>

            <div className="col-md-4 ms-auto flex justify-end">
                <img
                  src="/website/home-intro.png"
                  alt="Anisha Publications"
                  className="imgright img-fluid"
                  width={300}
                  height={300}
                />
            </div>

          </div>
        </div>
      </section>

      {/* 4) Forthcoming */}
      <section className="max-w-7xl mx-auto py-12 pb-0">

        <div className="text-center md:-mb-12">
          <h2 className="h2-custom text-lg font-semibold uppercase tracking-wide">
            Forthcoming Books
          </h2>
        </div>
        <BookRail title="" books={forthcoming} />
      </section>

    </>
  );
}
