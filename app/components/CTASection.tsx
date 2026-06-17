import Image from "next/image";

export default function CTASection() {
  return (
    <section className="py-24 md:py-36 relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=1920&q=85"
          alt="Ruang furniture mewah premium"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(58,42,24,0.93) 0%, rgba(92,64,34,0.88) 50%, rgba(58,42,24,0.93) 100%)",
          }}
        />
        <div className="absolute inset-0 pattern-overlay opacity-30" />
      </div>

      {/* Decorative lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.6), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.6), transparent)" }}
      />

      <div className="section-wrapper relative z-10 text-center">
        {/* Gold ornament */}
        <div className="flex justify-center mb-6">
          <svg width="40" height="40" viewBox="0 0 60 60" fill="none">
            <path d="M30 5 L35 25 L55 30 L35 35 L30 55 L25 35 L5 30 L25 25 Z" fill="rgba(201,169,110,0.3)" stroke="rgba(201,169,110,0.6)" strokeWidth="1"/>
            <circle cx="30" cy="30" r="6" fill="rgba(201,169,110,0.4)" />
          </svg>
        </div>

        <span className="section-label block mb-4" style={{ color: "var(--color-gold-light)" }}>
          Jasa Pembuatan Website
        </span>

        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.2rem, 5vw, 4rem)",
            fontWeight: 700,
            color: "var(--color-ivory)",
            lineHeight: 1.1,
            marginBottom: "1.5rem",
          }}
        >
          Ingin Website Toko
          <br />
          <em style={{ color: "var(--color-gold-muted)", fontStyle: "italic" }}>
            Semewah Ini?
          </em>
        </h2>

        <div
          className="gold-divider max-w-xs"
          style={{ margin: "0 auto 2rem" }}
        >
          <div
            className="gold-line"
            style={{
              flex: "none",
              margin: 0,
              background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.5), transparent)",
            }}
          />
        </div>

        <p
          className="text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: "rgba(250,248,243,0.8)" }}
        >
          Website demo ini dibuat oleh{" "}
          <strong style={{ color: "var(--color-gold-muted)" }}>Lumaspace</strong>{" "}
          untuk menunjukkan bagaimana bisnis furniture bisa tampil lebih elegan,
          profesional, dan siap dipercaya calon customer.
        </p>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            "Desain Premium & Elegan",
            "Mobile Responsive",
            "WhatsApp Terintegrasi",
            "SEO Friendly",
            "Galeri Produk Lengkap",
            "Cepat & Profesional",
          ].map((feature, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2"
              style={{
                background: "rgba(201,169,110,0.15)",
                border: "1px solid rgba(201,169,110,0.3)",
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-muted)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-xs font-medium tracking-wider" style={{ color: "rgba(250,248,243,0.85)" }}>
                {feature}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            id="cta-section-wa"
            href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
            style={{ fontSize: "0.9rem", padding: "1rem 2.5rem" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="relative z-10">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.115.551 4.1 1.515 5.824L.057 23.776a.5.5 0 0 0 .614.637l6.153-1.615C8.432 23.55 10.17 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.572-.476-5.075-1.307l-.333-.186-3.654.958.976-3.56-.207-.345A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            <span>Saya Mau Buat Web Seperti Ini</span>
          </a>

          <a
            id="cta-section-ig"
            href="https://www.instagram.com/lumaspace.web.id"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ borderColor: "rgba(201,169,110,0.5)", color: "var(--color-gold-light)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            Lihat Portfolio Kami
          </a>
        </div>

        {/* Contact info */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-8">
          <div className="flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ color: "var(--color-gold-muted)" }}>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.115.551 4.1 1.515 5.824L.057 23.776a.5.5 0 0 0 .614.637l6.153-1.615C8.432 23.55 10.17 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.572-.476-5.075-1.307l-.333-.186-3.654.958.976-3.56-.207-.345A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            <span className="text-sm" style={{ color: "rgba(250,248,243,0.7)" }}>
              +62 851-9419-1828
            </span>
          </div>
          <div
            className="w-px h-5"
            style={{ background: "rgba(201,169,110,0.3)" }}
          />
          <div className="flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span className="text-sm" style={{ color: "rgba(250,248,243,0.7)" }}>
              @lumaspace.web.id
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
