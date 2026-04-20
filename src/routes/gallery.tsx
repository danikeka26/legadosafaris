import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";
import galleryHero from "@/assets/route-hero-gallery.jpg";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Gallery — LegadoSafaris" },
      { name: "description", content: "Cinematic photo gallery of Tanzania safari, wildlife, landscapes, and culture." },
    ],
  }),
});

type Category = "all" | "wildlife" | "landscapes" | "culture";

const photos = [
  { id: 1, src: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=85&fit=crop", category: "wildlife" as Category, alt: "Lions in Serengeti" },
  { id: 2, src: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=1200&q=85&fit=crop", category: "landscapes" as Category, alt: "Zanzibar beach" },
  { id: 3, src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=85&fit=crop", category: "landscapes" as Category, alt: "Ngorongoro crater" },
  { id: 4, src: "https://images.unsplash.com/photo-1609198093458-45caab014420?w=1200&q=85&fit=crop", category: "landscapes" as Category, alt: "Mount Kilimanjaro" },
  { id: 5, src: "https://images.unsplash.com/photo-1551069613-1904dbdcda11?w=1200&q=85&fit=crop", category: "wildlife" as Category, alt: "Elephant in savanna" },
  { id: 6, src: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200&q=85&fit=crop", category: "wildlife" as Category, alt: "Giraffe at sunset" },
  { id: 7, src: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1200&q=85&fit=crop", category: "culture" as Category, alt: "Maasai people" },
  { id: 8, src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200&q=85&fit=crop", category: "landscapes" as Category, alt: "African sunset" },
  { id: 9, src: "https://images.unsplash.com/photo-1540202404-d0c7fe46a087?w=1200&q=85&fit=crop", category: "wildlife" as Category, alt: "Zebras at waterhole" },
  { id: 10, src: "https://images.unsplash.com/photo-1565197289568-03e2d55c3d25?w=1200&q=85&fit=crop", category: "culture" as Category, alt: "Stone Town Zanzibar" },
  { id: 11, src: "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?w=1200&q=85&fit=crop", category: "wildlife" as Category, alt: "Cheetah in grass" },
  { id: 12, src: "https://images.unsplash.com/photo-1468546462694-c1ab76d0c8c8?w=1200&q=85&fit=crop", category: "landscapes" as Category, alt: "Serengeti plains" },
];

function GalleryPage() {
  const { t } = useLocale();
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [lightbox, setLightbox] = useState<null | { src: string; alt: string }>(null);

  const categories: { key: Category; labelKey: string }[] = [
    { key: "all", labelKey: "gallery.all" },
    { key: "wildlife", labelKey: "gallery.wildlife" },
    { key: "landscapes", labelKey: "gallery.landscapes" },
    { key: "culture", labelKey: "gallery.culture" },
  ];

  const filtered = activeCategory === "all" ? photos : photos.filter((p) => p.category === activeCategory);

  return (
    <main className="cinema-section">
      {/* Cinematic hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55 animate-slow-zoom"
          style={{ backgroundImage: `url(${galleryHero})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <RevealOnScroll>
            <p className="text-cinema-gold uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4">
              {t("gallery.label")}
            </p>
            <h1 className="text-editorial text-5xl sm:text-6xl md:text-7xl font-bold text-white italic mb-4">
              {t("gallery.title")}
            </h1>
            <p className="text-white/75 text-base font-light leading-relaxed">
              Visual stories from Tanzania's wild heart.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Filter pills */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex flex-wrap gap-2 justify-center" role="group" aria-label={t("common.filter")}>
          {categories.map(({ key, labelKey }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              aria-pressed={activeCategory === key}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all min-h-[40px] focus-ring-cinema ${
                activeCategory === key
                  ? "bg-safari-gradient text-white shadow-glow-gold"
                  : "glass-panel text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {t(labelKey)}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="break-inside-avoid group relative cursor-zoom-in rounded-2xl overflow-hidden glass-panel hover:shadow-glow-gold transition-shadow"
                onClick={() => setLightbox({ src: photo.src, alt: photo.alt })}
                role="button"
                tabIndex={0}
                aria-label={photo.alt}
                onKeyDown={(e) => e.key === "Enter" && setLightbox({ src: photo.src, alt: photo.alt })}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                  <span className="text-white text-sm font-medium">{photo.alt}</span>
                  <ZoomIn className="text-cinema-gold h-6 w-6" aria-hidden="true" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 text-white glass-panel-strong rounded-full p-3 hover:scale-110 transition-transform focus-ring-cinema"
              aria-label={t("common.close")}
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-cinema"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
