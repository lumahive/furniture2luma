export default function ContactSection() {
  return (
    <section id="kontak" className="py-24 md:py-32" style={{ background: "var(--color-cream)" }}>
      <div className="section-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-start">
          {/* === LEFT === */}
          <div>
            <span className="section-label block mb-4">Hubungi Kami</span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "#3a2a18",
                lineHeight: 1.15,
                marginBottom: "1rem",
              }}
            >
              Dibuat oleh{" "}
              <em style={{ color: "#a07c3a", fontStyle: "italic" }}>
                Lumaspace
              </em>
            </h2>
            <div className="gold-line mb-6" style={{ margin: "0 0 1.5rem" }} />
            <p className="text-base leading-relaxed mb-8" style={{ color: "#5c4022", maxWidth: "480px" }}>
              Website demo furniture premium ini dibuat oleh Lumaspace — jasa pembuatan
              website profesional untuk bisnis Anda. Kami siap membantu bisnis Anda
              tampil lebih elegan dan dipercaya di dunia digital.
            </p>

            {/* Contact items */}
            <div className="flex flex-col gap-5 mb-10">
              <a
                id="contact-wa-link"
                href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 p-5 border transition-all duration-300 hover:border-[var(--color-gold-muted)] hover:shadow-md group"
                style={{
                  borderColor: "var(--color-parchment)",
                  background: "var(--color-ivory)",
                  textDecoration: "none",
                }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #25d366, #128c7e)" }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.115.551 4.1 1.515 5.824L.057 23.776a.5.5 0 0 0 .614.637l6.153-1.615C8.432 23.55 10.17 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.572-.476-5.075-1.307l-.333-.186-3.654.958.976-3.56-.207-.345A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase font-semibold mb-0.5" style={{ color: "#a07c3a" }}>
                    WhatsApp
                  </p>
                  <p className="font-semibold" style={{ color: "#3a2a18" }}>
                    +62 851-9419-1828
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#7a6244" }}>
                    Klik untuk chat langsung
                  </p>
                </div>
                <svg
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-gold-dark)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <a
                id="contact-ig-link"
                href="https://www.instagram.com/lumaspace.web.id"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 p-5 border transition-all duration-300 hover:border-[var(--color-gold-muted)] hover:shadow-md group"
                style={{
                  borderColor: "var(--color-parchment)",
                  background: "var(--color-ivory)",
                  textDecoration: "none",
                }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white" stroke="none">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="white" strokeWidth="2" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="white" strokeWidth="2" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase font-semibold mb-0.5" style={{ color: "#a07c3a" }}>
                    Instagram
                  </p>
                  <p className="font-semibold" style={{ color: "#3a2a18" }}>
                    @lumaspace.web.id
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#7a6244" }}>
                    Follow untuk inspirasi website
                  </p>
                </div>
                <svg
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-gold-dark)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <a
              id="contact-cta-wa"
              href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.115.551 4.1 1.515 5.824L.057 23.776a.5.5 0 0 0 .614.637l6.153-1.615C8.432 23.55 10.17 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.572-.476-5.075-1.307l-.333-.186-3.654.958.976-3.56-.207-.345A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              Chat Lumaspace
            </a>
          </div>

          {/* === RIGHT: Info card === */}
          <div
            className="p-8 md:p-10 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #3a2a18, #5c4022)",
              border: "1px solid rgba(201,169,110,0.2)",
            }}
          >
            {/* Pattern */}
            <div className="absolute inset-0 pattern-overlay opacity-20" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="gold-line" style={{ margin: 0 }} />
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--color-gold-light)",
                  }}
                >
                  Lumaspace
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  color: "var(--color-ivory)",
                  marginBottom: "1rem",
                  lineHeight: 1.2,
                }}
              >
                Jasa Pembuatan Website{" "}
                <em style={{ color: "var(--color-gold-muted)", fontStyle: "italic" }}>
                  Premium
                </em>
              </h3>

              <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(250,248,243,0.75)" }}>
                Kami membantu bisnis Anda hadir dengan tampilan website yang mewah,
                profesional, dan mengkonversi pengunjung menjadi customer nyata.
              </p>

              {/* Services list */}
              <div className="flex flex-col gap-3 mb-8">
                {[
                  "Website Toko Furniture",
                  "Website Toko Online",
                  "Landing Page Produk",
                  "Website Company Profile",
                  "Website Cafe & Resto",
                ].map((service, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-1.5 h-1.5 rotate-45 flex-shrink-0"
                      style={{ background: "var(--color-gold-muted)" }}
                    />
                    <span className="text-sm" style={{ color: "rgba(250,248,243,0.8)" }}>
                      {service}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="pt-6 mt-6"
                style={{ borderTop: "1px solid rgba(201,169,110,0.2)" }}
              >
                <p className="text-xs tracking-widest uppercase font-semibold mb-1" style={{ color: "var(--color-gold-muted)" }}>
                  Mulai konsultasi gratis
                </p>
                <p className="text-lg font-bold" style={{ color: "var(--color-ivory)" }}>
                  +62 851-9419-1828
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
