import Link from "next/link";
import Image from "next/image"
import { prisma } from "@/lib/db";

export default async function WebsiteFooter() {
  const settings = await prisma.siteSetting.findFirst({ orderBy: { id: "desc" } });

  return (
    <>
    <footer className="bg-footerBg mt-16 border-top">

      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">

        {/* Logo */}
        <div>
          <Link href="/">
            <Image
              src="/website/logo.png"
              alt="Anisha Publications"
              width={150}
              height={150}
            />
          </Link>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="fw-bold mb-3">Quick Links</h5>

          <ul className="list-unstyled text-muted space-y-1 mb-0">
            <li><Link href="/" className="nav-link">Home</Link></li>
            <li><Link href="/about-us" className="nav-link">About Us</Link></li>
            <li><Link href="/books" className="nav-link">Books</Link></li>
            <li><Link href="/ebooks" className="nav-link">EBooks</Link></li>
            <li><Link href="/api/catalogue" className="nav-link">Catalogue</Link></li>
            <li><Link href="/distributors" className="nav-link">Distributors</Link></li>
            <li><Link href="/terms-and-conditions" className="nav-link">Terms & Conditions</Link></li>
            <li><Link href="/privacy-policy" className="nav-link">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Address */}
        <div>
          <h5 className="fw-bold mb-3">Contact Us</h5>
          <div className="flex">
            <i className="bi bi-geo-alt text-muted text-lg"></i>
            <div className="text-muted ms-2 me-md-4 mb-0">
              {settings?.companyName && <div className="font-bold">{settings.companyName}</div>}
              {settings?.address && <div>{settings.address}</div>}
            </div>
          </div>
        </div>

        {/* Phone & Email */}
        <div>
          <h5 className="fw-bold mb-3 invisible md:visible">Contact</h5>
          <div className="space-y-2">
            <div className="flex items-center">
              {settings?.contactNumber && <div><i className="bi bi-telephone text-muted text-lg me-1"></i>
              {settings.contactNumber}</div>}
              </div>
            </div>

            <div className="flex items-center">
              {settings?.emailAddress && <div><i className="bi bi-envelope text-muted text-lg me-2"></i>
              {settings.emailAddress}</div>}
            </div>
          </div>

        </div>
      
      {/* Bottom Bar */}

      <div className="border-top py-3 text-muted">

        <div className="max-w-7xl px-4 mx-auto flex justify-between items-center">

          <div>
            © 2026 Anisha Publications. All rights reserved.
          </div>

          <div className="flex gap-3">
            <Link href="#" className="nav-link" aria-label="Facebook">
              <i className="bi bi-facebook text-[20px] hover:opacity-75"></i>
            </Link>

            <Link href="#" className="nav-link" aria-label="Twitter">
              <i className="bi bi-twitter text-[20px] hover:opacity-75"></i>
            </Link>

            <Link href="#" className="nav-link" aria-label="Instagram">
              <i className="bi bi-instagram text-[20px] hover:opacity-75"></i>
            </Link>
          </div>

        </div>
      </div>

    </footer>

    </>
  );
}
