import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [{ title: "Gallery — LegadoSafaris" }],
  }),
});

type Category = "all" | "wildlife" | "landscapes" | "culture";

const photos = [
  { id: 1, src: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80&fit=crop", category: "wildlife" as Category, alt: "Lions in Serengeti" },
  { id: 2, src: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=800&q=80&fit=crop", category: "landscapes" as Category, alt: "Zanzibar beach" },
  { id: 3, src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80&fit=crop", category: "landscapes" as Category, alt: "Ngorongoro crater" },
  { id: 4, src: "https://images.unsplash.com/photo-1609198093458-45caab014420?w=800&q=80&fit=crop", category: "landscapes" as Category, alt: "Mount Kilimanjaro" },
  { id: 5, src: "https://images.unsplash.com/photo-1551069613-1904dbdcda11?w=800&q=80&fit=crop", category: "wildlife" as Category, alt: "Elephant in savanna" },
  { id: 6, src: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80&fit=crop", category: "wildlife" as Category, alt: "Giraffe at sunset" },
  { id: 7, src: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800&q=80&fit=crop", category: "culture" as Category, alt: "Maasai people" },
  { id: 8, src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80&fit=crop", category: "landscapes" as Category, alt: "African sunset" },
  { id: 9, src: "https://images.unsplash.com/photo-1540202404-d0c7fe46a087?w=800&q=80&fit=crop", category: "wildlife" as Category, alt: "Zebras at waterhole" },
  { id: 10, src: "https://images.unsplash.com/photo-1565197289568-03e2d55c3d25?w=800&q=80&fit=crop", category: "culture" as Category, alt: "Stone Town Zanzibar" },
  { id: 11, src: "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?w=800&q=80&fit=crop", category: "wildlife" as Category, alt: "Cheetah in grass" },
  { id: 12, src: "https://images.unsplash.com/photo-1468546462694-c1ab76d0c8c8?w=800&q=80&fit=crop", category: "landscapes" as Category, alt: "Serengeti plains" },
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
    <main className="pt-16 pb-20">
      {/* Hero */}
      <section className="py-16 bg-stone-900 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1549366021-9f761d450615?w=1600&q=80&fit=crop)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-amber-400 font-semibold text-sm uppercase tracking-widest mb-3">
            {t("gallery.label")}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">{t("gallery.title")}</h1>
        </div>
      </section>

      {/* Filter */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
        <div className="flex flex-wrap gap-2 justify-center mb-8" role="group" aria-label={t("common.filter")}>
          {categories.map(({ key, labelKey }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              aria-pressed={activeCategory === key}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors min-h-[40px] ${
                activeCategory === key
                  ? "bg-amber-600 text-white"
                  : "bg-stone-100 dark:bg-stone-800 text-foreground hover:bg-amber-100 dark:hover:bg-amber-950/30"
              }`}
            >
              {t(labelKey)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="break-inside-avoid group relative cursor-zoom-in rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                onClick={() => setLightbox({ src: photo.src, alt: photo.alt })}
                role="button"
                tabIndex={0}
                aria-label={photo.alt}
                onKeyDown={(e) => e.key === "Enter" && setLightbox({ src: photo.src, alt: photo.alt })}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8" aria-hidden="true" />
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
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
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
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
