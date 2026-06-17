import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen w-full overflow-hidden flex items-center"
    >
      {/* === HERO BACKGROUND IMAGE === */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=90"
          alt="Ruang tamu mewah dengan furniture premium"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Warm light overlay */}
        <div className="absolute inset-0 hero-overlay" />
        {/* Subtle vignette bottom */}
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              "linear-gradient(to top, rgba(250,248,243,0.95), transparent)",
          }}
        />
      </div>

      {/* === DECORATIVE PATTERN === */}
      <div className="absolute inset-0 z-0 pattern-overlay opacity-40" />

      {/* === DECORATIVE GOLD CORNER ELEMENTS === */}
      <div
        className="absolute top-28 left-8 md:left-16 w-16 h-16 border-t-2 border-l-2 hidden md:block"
        style={{ borderColor: "rgba(201,169,110,0.4)" }}
      />
      <div
        className="absolute bottom-20 right-8 md:right-16 w-16 h-16 border-b-2 border-r-2 hidden md:block"
        style={{ borderColor: "rgba(201,169,110,0.4)" }}
      />

      {/* === CONTENT === */}
      <div className="relative z-10 section-wrapper w-full pt-24 pb-20 md:pt-32 md:pb-28">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="flex items-center gap-3 mb-6 animate-fade-up">
            <div className="gold-line" />
            <span className="section-label">Premium Collection 2025</span>
          </div>

          {/* Main heading */}
          <h1
            className="animate-fade-up mb-6"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.8rem, 6vw, 5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#3a2a18",
              animationDelay: "0.1s",
            }}
          >
            Furniture Elegan
            <br />
            <em
              style={{
                color: "#a07c3a",
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              untuk Ruang
            </em>
            <br />
            yang Lebih Berkelas
          </h1>

          {/* Subheading */}
          <p
            className="animate-fade-up mb-10 text-base md:text-lg leading-relaxed max-w-xl"
            style={{
              color: "#5c4022",
              animationDelay: "0.2s",
            }}
          >
            Luma Furniture menghadirkan pilihan furniture premium untuk rumah,
            kantor, cafe, showroom, dan ruang usaha dengan desain elegan,
            nyaman, dan berkarakter.
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-fade-up flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              id="hero-cta-koleksi"
              href="#koleksi"
              className="btn-gold"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              <span>Lihat Koleksi</span>
            </a>
            <a
              id="hero-cta-wa"
              href="https://wa.me/6285194191828?text=Halo%20Lumaspace%2C%20saya%20mau%20buat%20web%20seperti%20ini"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Saya Mau Buat Web Seperti Ini
            </a>
          </div>

          {/* Stats row */}
          <div
            className="animate-fade-up mt-14 flex items-center gap-8 sm:gap-12"
            style={{ animationDelay: "0.4s" }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: "#a07c3a",
                  lineHeight: 1,
                }}
              >
                500+
              </div>
              <div className="text-xs font-medium tracking-widest uppercase text-[#5c4022] mt-1">
                Desain Produk
              </div>
            </div>
            <div
              className="w-px h-10"
              style={{ background: "rgba(201,169,110,0.4)" }}
            />
            <div>
              <div
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: "#a07c3a",
                  lineHeight: 1,
                }}
              >
                12+
              </div>
              <div className="text-xs font-medium tracking-widest uppercase text-[#5c4022] mt-1">
                Kategori
              </div>
            </div>
            <div
              className="w-px h-10"
              style={{ background: "rgba(201,169,110,0.4)" }}
            />
            <div>
              <div
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: "#a07c3a",
                  lineHeight: 1,
                }}
              >
                100%
              </div>
              <div className="text-xs font-medium tracking-widest uppercase text-[#5c4022] mt-1">
                Kualitas Premium
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === RIGHT SIDE GALLERY FLOAT (desktop) === */}
      <div className="absolute right-0 top-0 bottom-0 w-[38%] hidden xl:flex flex-col gap-4 pr-8 2xl:pr-16 pt-32 pb-20 z-10">
        <div className="flex-1 rounded-none overflow-hidden relative shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85"
            alt="Sofa premium mewah"
            fill
            className="object-cover object-center transition-transform duration-700 hover:scale-105"
            sizes="38vw"
          />
          <div
            className="absolute bottom-0 left-0 right-0 p-4"
            style={{
              background:
                "linear-gradient(to top, rgba(58,42,24,0.7), transparent)",
            }}
          >
            <p className="text-white text-xs font-medium tracking-widest uppercase">
              Sofa Premium Collection
            </p>
          </div>
        </div>
        <div className="flex gap-4" style={{ height: "160px" }}>
          <div className="flex-1 overflow-hidden relative shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&q=85"
              alt="Meja makan elegan"
              fill
              className="object-cover object-center transition-transform duration-700 hover:scale-105"
              sizes="19vw"
            />
          </div>
          <div className="flex-1 overflow-hidden relative shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=85"
              alt="Interior mewah ruangan"
              fill
              className="object-cover object-center transition-transform duration-700 hover:scale-105"
              sizes="19vw"
            />
          </div>
        </div>
      </div>

      {/* === SCROLL INDICATOR === */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-float">
        <span className="text-[0.6rem] tracking-[0.2em] uppercase text-[#a07c3a] font-medium">
          Scroll
        </span>
        <div
          className="w-px h-8"
          style={{ background: "linear-gradient(to bottom, #a07c3a, transparent)" }}
        />
      </div>
    </section>
  );
}
