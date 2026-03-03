"use client";

import Link from "next/link";
import Image from "next/image"
import "./navbar.css";

export default function WebsiteNavbar() {

  return (
    <nav className="custom-navbar">

      <div className="nav-container container">

        {/* Logo */}
        <Link href="/" className="logo">
          <Image
            src="/website/logo.png"
            alt="Anisha Publications"
            width={100}
            height={100}
            priority
            loading="eager"
          />
        </Link>

        {/* Hidden checkbox toggle */}
        <input type="checkbox" id="menu-toggle" />

        {/* Hamburger */}
        <label htmlFor="menu-toggle" className="menu-icon">
          ☰
        </label>

        {/* Menu */}
        <div className="menu">

          <Link href="/" className="nav-link">Home</Link>

          <Link href="/about-us" className="nav-link">About us</Link>

          <Link href="/books" className="nav-link">Books</Link>

          <Link href="/api/catalogue" className="nav-link">Catalogue</Link>

          <Link href="/contact-us" className="nav-link">Contact us</Link>

          <Link href="/university/login" className="btn btn-outline-primary rounded-pill px-4 ms-4">
            <i className="bi bi-person-fill me-1"></i>
            University Login
          </Link>

        </div>

      </div>

    </nav>
  );
}