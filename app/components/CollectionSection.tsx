import Image from "next/image";

const categories = [
  {
    id: "sofa-premium",
    name: "Sofa Premium",
    desc: "Sofa mewah dengan bahan berkualitas tinggi untuk ruang tamu Anda",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85",
    tag: "Terlaris",
  },
  {
    id: "meja-makan",
    name: "Meja Makan",
    desc: "Meja makan elegan dari kayu solid pilihan untuk keluarga",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=85",
    tag: "Premium",
  },
  {
    id: "kursi-elegan",
    name: "Kursi Elegan",
    desc: "Kursi dengan desain eksklusif dan kenyamanan tak tertandingi",
    img: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=85",
    tag: "Eksklusif",
  },
  {
    id: "lemari-pakaian",
    name: "Lemari Pakaian",
    desc: "Lemari custom dengan finishing premium dan sistem penyimpanan cerdas",
    img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=85",
    tag: "Custom",
  },
  {
    id: "rak-tv",
    name: "Rak TV",
    desc: "Rak TV modern minimalis yang memperindah ruang keluarga Anda",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=85",
    tag: "Modern",
  },
  {
    id: "tempat-tidur",
    name: "Tempat Tidur",
    desc: "Tempat tidur mewah dengan headboard elegan untuk kamar istimewa",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=85",
    tag: "Luxury",
  },
  {
    id: "meja-kerja",
    name: "Meja Kerja",
    desc: "Meja kerja ergonomis berdesain profesional untuk produktivitas maksimal",
    img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=85",
    tag: "Ergonomis",
  },
  {
    id: "cabinet-custom",
    name: "Cabinet Custom",
    desc: "Cabinet multifungsi yang dirancang khusus sesuai kebutuhan ruangan",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=85",
    tag: "Custom",
  },
  {
    id: "kitchen-set",
    name: "Kitchen Set",
    desc: "Kitchen set premium dengan material tahan lama dan desain estetis",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85",
    tag: "Premium",
  },
  {
    id: "furniture-cafe",
    name: "Furniture Cafe & Resto",
    desc: "Hadirkan suasana cafe premium dengan furniture elegan dan tahan lama",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=85",
    tag: "Commercial",
  },
  {
    id: "furniture-kantor",
    name: "Furniture Kantor",
    desc: "Lengkapi kantor Anda dengan furniture profesional berkesan mewah",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=85",
    tag: "Office",
  },
  {
    id: "dekorasi-interior",
    name: "Dekorasi Interior",
    desc: "Aksesori dan dekorasi interior untuk sentuhan final yang sempurna",
    img: "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?w=600&q=85",
    tag: "Dekorasi",
  },
];

export default function CollectionSection() {
  return (
    <section id="koleksi" className="py-24 md:py-36" style={{ background: "var(--color-warm-white)" }}>
      <div className="section-wrapper">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label block mb-4">Furniture Pilihan</span>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              color: "#3a2a18",
              marginBottom: "1rem",
            }}
          >
            Koleksi Furniture Pilihan
          </h2>
          <div className="gold-divider max-w-xs" style={{ margin: "0 auto 1rem" }}>
            <div className="gold-line" style={{ flex: "none", margin: "0" }} />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--color-gold)" style={{ flexShrink: 0 }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <div className="gold-line" style={{ flex: "none", margin: "0" }} />
          </div>
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: "#5c4022" }}>
            Temukan berbagai pilihan furniture premium yang dirancang untuk menghadirkan
            keindahan dan kenyamanan di setiap ruang Anda.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div key={cat.id} id={cat.id} className="luxury-card group">
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  className="object-cover object-center transition-transform duration-600 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span className="category-badge">{cat.tag}</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5">
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.3rem",
                    fontWeight: 600,
                    color: "#3a2a18",
                    marginBottom: "0.4rem",
                  }}
                >
                  {cat.name}
                </h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "#7a6244" }}>
                  {cat.desc}
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-px flex-1" style={{ background: "var(--color-parchment)" }} />
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
