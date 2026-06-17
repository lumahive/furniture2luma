import Image from "next/image";

const galleryItems = [
  {
    id: "gallery-1",
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=85",
    alt: "Ruang tamu mewah dengan sofa premium",
    label: "Ruang Tamu Mewah",
    span: "lg:col-span-2",
    aspectClass: "aspect-[16/9]",
  },
  {
    id: "gallery-2",
    src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85",
    alt: "Sofa elegan berkualitas tinggi",
    label: "Sofa Elegan",
    span: "",
    aspectClass: "aspect-square",
  },
  {
    id: "gallery-3",
    src: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=85",
    alt: "Ruang makan premium elegan",
    label: "Ruang Makan Premium",
    span: "",
    aspectClass: "aspect-square",
  },
  {
    id: "gallery-4",
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=85",
    alt: "Kamar tidur modern luxury",
    label: "Kamar Tidur Modern",
    span: "",
    aspectClass: "aspect-square",
  },
  {
    id: "gallery-5",
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=85",
    alt: "Cabinet custom premium",
    label: "Cabinet Custom",
    span: "",
    aspectClass: "aspect-square",
  },
  {
    id: "gallery-6",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=85",
    alt: "Kantor elegan dengan furniture premium",
    label: "Kantor Premium",
    span: "lg:col-span-2",
    aspectClass: "aspect-[16/9]",
  },
];

export default function GallerySection() {
  return (
    <section id="galeri" className="py-24 md:py-36" style={{ background: "var(--color-warm-white)" }}>
      <div className="section-wrapper">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label block mb-4">Inspirasi Ruangan</span>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              color: "#3a2a18",
              marginBottom: "1rem",
            }}
          >
            Galeri Inspirasi Furniture
          </h2>
          <div className="gold-divider max-w-xs" style={{ margin: "0 auto 1rem" }}>
            <div className="gold-line" style={{ flex: "none", margin: 0 }} />
            <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-gold)" style={{ flexShrink: 0 }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <div className="gold-line" style={{ flex: "none", margin: 0 }} />
          </div>
          <p className="text-base max-w-2xl mx-auto mt-4" style={{ color: "#5c4022" }}>
            Jelajahi berbagai inspirasi desain interior premium yang menghadirkan keindahan
            dan kemewahan dalam setiap detail ruangan.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className={`gallery-item ${item.span}`}
            >
              <div className={`relative ${item.aspectClass} overflow-hidden`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="gallery-overlay" />
                <div className="gallery-label">
                  <p className="text-white text-xs font-semibold tracking-widest uppercase">
                    {item.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-12">
          <p className="text-sm italic" style={{ color: "var(--color-wood-light)" }}>
            * Tampilan galeri menunjukkan konsep desain interior premium
          </p>
        </div>
      </div>
    </section>
  );
}
