
import Link from "next/link";
import { prisma } from "@/lib/db";
import WebsiteSearchBar from "./WebsiteSearchBar";
import WebsiteNavbar from "./WebsiteNavbar";

export default async function WebsiteHeader() {

  const settings = await prisma.siteSetting.findFirst({
    orderBy: { id: "desc" },
  });

  return (
    <header>
      {/* 1) Top strip */}
      <div className="topbar text-white text-xs">
        <div className="max-w-7xl mx-auto py-2 flex justify-end items-center">
          <div className="flex gap-3 items-center">
            <div className="flex items-center gap-2 mr-5">
              {settings?.contactNumber ? <span className="text-xl"><i className="bi bi-telephone text-xl"></i> {settings.contactNumber}</span> : <span>&nbsp;</span>}
            </div>
          
            {settings?.facebookUrl && (
              <Link href={settings.facebookUrl} className="text-light" aria-label="Facebook">
                <i className="bi bi-facebook hover:opacity-75 cursor-pointer text-[20px]"></i>
              </Link>
            )}
            {settings?.xUrl && (
              <Link href={settings.xUrl} className="text-light" aria-label="Twitter">
                <i className="bi bi-twitter-x hover:opacity-75 cursor-pointer text-[20px]"></i>
              </Link>
            )}
            {settings?.instagramUrl && (
              <Link href={settings.instagramUrl} className="text-light" aria-label="Instagram">
                <i className="bi bi-instagram hover:opacity-75 cursor-pointer text-[20px]"></i>
              </Link>
            )}
            {settings?.linkedInUrl && (
              <Link href={settings.linkedInUrl} className="text-light" aria-label="Linkedin">
                <i className="bi bi-linkedin hover:opacity-75 cursor-pointer text-[20px]"></i>
              </Link>
            )}
          </div>
        </div>
      </div>

      <WebsiteNavbar />

      <div className="bg-white">
        <div className="max-w-7xl mx-auto pt-3 pb-2">
          <WebsiteSearchBar />
        </div>
      </div>
    </header>
  );
}
