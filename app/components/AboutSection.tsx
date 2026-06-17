import Image from "next/image";

const highlights = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    text: "Furniture untuk rumah dan ruang usaha",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    text: "Tampilan produk yang rapi dan eksklusif",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    text: "Cocok untuk bisnis furniture yang ingin naik kelas",
  },
];

export default function AboutSection() {
  return (
    <section id="tentang" className="py-24 md:py-36" style={{ background: "var(--color-cream)" }}>
      <div className="section-wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* === IMAGE SIDE === */}
          <div className="relative order-2 lg:order-1">
            {/* Main image */}
            <div className="relative aspect-[4/5] overflow-hidden shadow-2xl" style={{ maxWidth: "500px" }}>
              <Image
                src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=90"
                alt="Showroom Luma Furniture premium"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating accent card */}
            <div
              className="absolute bottom-[-2rem] right-0 lg:right-[-2rem] p-6 shadow-xl"
              style={{
                background: "var(--color-ivory)",
                border: "1px solid var(--color-gold-muted)",
                maxWidth: "200px",
              }}
            >
              <div className="gold-line mb-3" />
              <p
                style={{ fontFamily: "var(--font-heading)", fontSize: "2.2rem", fontWeight: 700, color: "#a07c3a", lineHeight: 1 }}
              >
                10+
              </p>
              <p className="text-xs tracking-widest uppercase font-medium mt-1" style={{ color: "#5c4022" }}>
                Tahun Pengalaman
              </p>
            </div>
            {/* Gold corner decor */}
            <div
              className="absolute top-[-1rem] left-[-1rem] w-12 h-12 border-t-2 border-l-2"
              style={{ borderColor: "var(--color-gold-muted)" }}
            />
          </div>

          {/* === TEXT SIDE === */}
          <div className="order-1 lg:order-2">
            <span className="section-label block mb-4">Tentang Kami</span>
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
              Tentang{" "}
              <em style={{ color: "#a07c3a", fontStyle: "italic" }}>Luma</em>{" "}
              Furniture
            </h2>
            <div className="gold-line mb-6" style={{ margin: "0" }} />

            <p className="text-base leading-relaxed mb-6" style={{ color: "#5c4022" }}>
              Luma Furniture adalah contoh toko furniture premium yang menghadirkan
              berbagai pilihan furniture untuk menciptakan ruangan yang lebih nyaman,
              rapi, dan berkelas.
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: "#5c4022" }}>
              Website ini memperlihatkan bagaimana sebuah bisnis furniture dapat tampil
              lebih profesional, elegan, dan mudah dipercaya melalui tampilan digital
              yang mewah.
            </p>

            {/* Highlights */}
            <div className="flex flex-col gap-5">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div
                    className="feature-icon mt-0.5"
                    style={{ minWidth: "3rem", minHeight: "3rem" }}
                  >
                    {item.icon}
                  </div>
                  <p className="text-sm leading-relaxed pt-3" style={{ color: "#3a2a18", fontWeight: 500 }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10">
              <a
                id="about-cta-koleksi"
                href="#koleksi"
                className="btn-gold"
              >
                <span>Jelajahi Koleksi</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
