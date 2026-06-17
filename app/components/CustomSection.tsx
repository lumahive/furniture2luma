import Image from "next/image";

const services = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    label: "Lemari & Cabinet",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" />
        <path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2" />
      </svg>
    ),
    label: "Meja Kerja",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7h18M3 12h18M3 17h18" />
      </svg>
    ),
    label: "Kitchen Set",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="1" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
    label: "Rak Display",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
      </svg>
    ),
    label: "Furniture Ruang Usaha",
  },
];

export default function CustomSection() {
  return (
    <section id="custom" className="py-24 md:py-36" style={{ background: "var(--color-cream)" }}>
      <div className="section-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-20 items-center">
          {/* === IMAGE SIDE === */}
          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden shadow-2xl" style={{ maxWidth: "520px" }}>
              <Image
                src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=90"
                alt="Furniture custom premium dari Luma Furniture"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Decorative overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top right, rgba(58,42,24,0.3), transparent)",
                }}
              />
            </div>
            {/* Floating label */}
            <div
              className="absolute top-8 right-0 lg:right-[-1.5rem] px-6 py-4 shadow-xl"
              style={{
                background: "var(--color-gold-dark)",
                color: "white",
              }}
            >
              <p className="text-xs tracking-widest uppercase font-medium">
                Layanan Custom
              </p>
              <p
                style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontWeight: 700, lineHeight: 1, marginTop: "0.25rem" }}
              >
                Made to Order
              </p>
            </div>
          </div>

          {/* === TEXT SIDE === */}
          <div>
            <span className="section-label block mb-4">Sesuai Kebutuhan Anda</span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 700,
                color: "#3a2a18",
                lineHeight: 1.15,
                marginBottom: "1.5rem",
              }}
            >
              Furniture Custom untuk
              <br />
              <em style={{ color: "#a07c3a", fontStyle: "italic" }}>
                Kebutuhan Ruang Anda
              </em>
            </h2>
            <div className="gold-line mb-6" style={{ margin: "0 0 1.5rem" }} />

            <p className="text-base leading-relaxed mb-8" style={{ color: "#5c4022" }}>
              Luma Furniture menampilkan konsep layanan custom untuk kebutuhan lemari,
              cabinet, meja kerja, kitchen set, rak display, dan furniture ruang usaha.
              Dengan website yang rapi, calon customer bisa lebih mudah memahami layanan
              custom yang ditawarkan.
            </p>

            {/* Service tags */}
            <div className="flex flex-wrap gap-3 mb-10">
              {services.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2.5 border transition-all duration-300 hover:border-[var(--color-gold-muted)] hover:bg-[var(--color-ivory)] cursor-default"
                  style={{
                    borderColor: "var(--color-parchment)",
                    background: "var(--color-ivory)",
                  }}
                >
                  <span style={{ color: "var(--color-gold-dark)" }}>{s.icon}</span>
                  <span className="text-xs font-semibold tracking-wider" style={{ color: "#3a2a18" }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Process steps */}
            <div className="flex flex-col gap-4 mb-10">
              {[
                "Konsultasi desain sesuai selera dan kebutuhan",
                "Pemilihan material premium berkualitas tinggi",
                "Pengerjaan detail dengan standar premium",
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div
                    className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-xs font-bold"
                    style={{
                      background: "var(--color-gold-dark)",
                      color: "white",
                      marginTop: "2px",
                    }}
                  >
                    {i + 1}
                  </div>
                  <p className="text-sm" style={{ color: "#5c4022", paddingTop: "4px" }}>
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <a
              id="custom-cta-wa"
              href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.115.551 4.1 1.515 5.824L.057 23.776a.5.5 0 0 0 .614.637l6.153-1.615C8.432 23.55 10.17 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.844 0-3.572-.476-5.075-1.307l-.333-.186-3.654.958.976-3.56-.207-.345A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
              Saya Mau Buat Web Seperti Ini
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
