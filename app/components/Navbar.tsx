"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#koleksi", label: "Koleksi" },
  { href: "#custom", label: "Custom" },
  { href: "#galeri", label: "Galeri" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_30px_rgba(44,36,22,0.08)] border-b border-[#ede8dc]"
            : "bg-transparent"
        }`}
      >
        <div className="section-wrapper">
          <nav className="flex items-center justify-between h-[72px] md:h-[80px]">
            {/* Logo */}
            <a
              href="#beranda"
              onClick={(e) => handleNavClick(e, "#beranda")}
              className="flex flex-col leading-none group cursor-pointer"
            >
              <span
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-2xl md:text-3xl font-bold tracking-widest text-[#3a2a18] group-hover:text-[#a07c3a] transition-colors duration-300"
              >
                LUMA
              </span>
              <span
                style={{ fontFamily: "var(--font-body)" }}
                className="text-[0.55rem] tracking-[0.35em] font-500 text-[#a07c3a] uppercase"
              >
                Furniture
              </span>
            </a>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="nav-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <a
                href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-sm"
              >
                <span>Buat Web Seperti Ini</span>
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-0.5 bg-[#3a2a18] transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-[#3a2a18] transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-[#3a2a18] transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </nav>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-400 ${
            mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
          style={{ background: "rgba(255,252,248,0.98)" }}
        >
          <div className="section-wrapper py-6 flex flex-col gap-4 border-t border-[#ede8dc]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="nav-link text-base py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-2 justify-center"
              onClick={() => setMobileOpen(false)}
            >
              <span>Buat Web Seperti Ini</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
