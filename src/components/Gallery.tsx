import Image from "next/image";

const images = [
  { src: "/images/crowd-lights.jpg", alt: "Multidão com luzes no palco" },
  { src: "/images/audience-hands.jpg", alt: "Plateia com mãos levantadas" },
  { src: "/images/crowd-dancing.jpg", alt: "Multidão dançando" },
  { src: "/images/crowd-celebration.jpg", alt: "Celebração" },
  { src: "/images/crowd-arms.jpg", alt: "Braços levantados em adoração" },
  { src: "/images/crowd-worship.jpg", alt: "Adoração coletiva" },
  { src: "/images/crowd-excited.jpg", alt: "Multidão animada" },
  { src: "/images/cross-sunset.jpg", alt: "Cruz ao pôr do sol" },
];

export default function Gallery() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm font-bold uppercase tracking-widest">
            Galeria
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-3 mb-6">
            A Atmosfera do{" "}
            <span className="bg-gradient-to-r from-gold-500 to-gold-300 bg-clip-text text-transparent">
              Festival
            </span>
          </h2>
          <p className="text-purple-300 text-lg max-w-2xl mx-auto">
            Sinta a energia e a uncao que vai envolver este evento.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative break-inside-avoid rounded-2xl overflow-hidden group"
            >
              <div className={`relative ${i % 3 === 0 ? "h-80" : i % 3 === 1 ? "h-64" : "h-72"}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
