const advantages = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Produk terlihat lebih eksklusif dan terpercaya",
    desc: "Tampilan website premium meningkatkan persepsi kualitas produk furniture Anda secara signifikan.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Calon customer mudah melihat koleksi furniture",
    desc: "Galeri produk yang rapi memudahkan calon pembeli dalam memilih dan memutuskan pembelian.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: "Cocok untuk traffic dari Instagram, Facebook Ads, dan Google",
    desc: "Website profesional mengkonversi traffic media sosial dan iklan menjadi customer nyata.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
    title: "Informasi toko terlihat lebih rapi dan profesional",
    desc: "Struktur informasi yang terorganisir membangun kepercayaan dan citra brand yang kuat.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: "Bisa menampilkan galeri, kategori, dan layanan custom",
    desc: "Showcase produk lengkap dengan kategori terstruktur dan halaman layanan custom yang menarik.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Memudahkan customer menghubungi lewat WhatsApp",
    desc: "Tombol WhatsApp terintegrasi di seluruh halaman mempercepat proses konsultasi dan penjualan.",
  },
];

export default function AdvantagesSection() {
  return (
    <section
      className="py-24 md:py-36 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #3a2a18 0%, #5c4022 40%, #3a2a18 100%)",
      }}
    >
      {/* Gold pattern overlay */}
      <div className="absolute inset-0 pattern-overlay opacity-20" />

      {/* Decorative elements */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.5), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.5), transparent)" }}
      />

      <div className="section-wrapper relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label block mb-4" style={{ color: "var(--color-gold-light)" }}>
            Mengapa Website Premium?
          </span>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              color: "var(--color-ivory)",
              marginBottom: "1rem",
            }}
          >
            Keunggulan Toko Furniture
            <br />
            <em style={{ color: "var(--color-gold-muted)", fontStyle: "italic" }}>
              dengan Website Premium
            </em>
          </h2>
          <div
            className="gold-divider max-w-xs"
            style={{ margin: "0 auto" }}
          >
            <div
              className="gold-line"
              style={{
                flex: "none",
                margin: "0",
                background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.6), transparent)",
              }}
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, i) => (
            <div
              key={i}
              className="adv-card p-7 transition-all duration-400 cursor-pointer"
            >
              <div
                className="feature-icon mb-5"
                style={{
                  background: "linear-gradient(135deg, rgba(201,169,110,0.2), rgba(201,169,110,0.1))",
                  color: "var(--color-gold-muted)",
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "var(--color-ivory)",
                  marginBottom: "0.75rem",
                  lineHeight: 1.3,
                }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(250,248,243,0.65)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <a
            id="advantages-cta-wa"
            href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="relative z-10">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.115.551 4.1 1.515 5.824L.057 23.776a.5.5 0 0 0 .614.637l6.153-1.615C8.432 23.55 10.17 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.572-.476-5.075-1.307l-.333-.186-3.654.958.976-3.56-.207-.345A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            <span>Saya Mau Buat Web Seperti Ini</span>
          </a>
        </div>
      </div>
    </section>
  );
}
