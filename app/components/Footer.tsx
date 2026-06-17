export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: "#beranda", label: "Beranda" },
    { href: "#tentang", label: "Tentang" },
    { href: "#koleksi", label: "Koleksi" },
    { href: "#custom", label: "Custom" },
    { href: "#galeri", label: "Galeri" },
    { href: "#kontak", label: "Kontak" },
  ];

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #2c2416 0%, #1a160e 100%)",
        borderTop: "1px solid rgba(201,169,110,0.2)",
      }}
    >
      {/* Top pattern */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,169,110,0.5) 30%, rgba(201,169,110,0.5) 70%, transparent)",
        }}
      />

      <div className="section-wrapper py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 xl:gap-16">
          {/* === Brand === */}
          <div>
            <div className="flex flex-col mb-5">
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "var(--color-ivory)",
                  lineHeight: 1,
                }}
              >
                LUMA
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.3em",
                  color: "var(--color-gold-muted)",
                  textTransform: "uppercase",
                }}
              >
                Furniture
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(250,248,243,0.55)" }}>
              Demo website furniture premium oleh Lumaspace untuk menunjukkan
              bagaimana bisnis furniture bisa tampil lebih elegan dan profesional.
            </p>
            <div className="flex items-center gap-2">
              <div className="gold-line" style={{ flex: "none", margin: 0, width: "30px" }} />
              <span className="text-xs tracking-widest" style={{ color: "var(--color-gold-muted)" }}>
                by Lumaspace
              </span>
            </div>
          </div>

          {/* === Navigation === */}
          <div>
            <h4
              className="text-xs tracking-widest uppercase font-semibold mb-5"
              style={{ color: "var(--color-gold-muted)" }}
            >
              Navigasi
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="footer-link footer-nav-link flex items-center gap-2"
                  >
                    <span className="footer-nav-line" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* === Contact === */}
          <div>
            <h4
              className="text-xs tracking-widest uppercase font-semibold mb-5"
              style={{ color: "var(--color-gold-muted)" }}
            >
              Kontak Lumaspace
            </h4>
            <div className="flex flex-col gap-4">
              <a
                id="footer-wa"
                href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link flex items-center gap-3"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-gold-muted)" style={{ flexShrink: 0 }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.115.551 4.1 1.515 5.824L.057 23.776a.5.5 0 0 0 .614.637l6.153-1.615C8.432 23.55 10.17 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.572-.476-5.075-1.307l-.333-.186-3.654.958.976-3.56-.207-.345A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                +62 851-9419-1828
              </a>
              <a
                id="footer-ig"
                href="https://www.instagram.com/lumaspace.web.id"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link flex items-center gap-3"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                @lumaspace.web.id
              </a>
            </div>

            <div className="mt-6">
              <a
                id="footer-cta"
                href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-xs py-3 px-5"
                style={{ display: "inline-flex" }}
              >
                <span>Buat Web Seperti Ini</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(201,169,110,0.15)" }}
        >
          <p className="text-xs text-center md:text-left" style={{ color: "rgba(250,248,243,0.35)" }}>
            © {currentYear} Luma Furniture · Demo website oleh{" "}
            <a
              href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              style={{ color: "var(--color-gold-muted)" }}
            >
              Lumaspace
            </a>
          </p>
          <p className="text-xs" style={{ color: "rgba(250,248,243,0.3)" }}>
            Desain elegan · Tampilan premium · Siap dipercaya
          </p>
        </div>
      </div>
    </footer>
  );
}
