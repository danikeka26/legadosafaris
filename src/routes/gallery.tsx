import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const images = [
  { id: 1, category: "safari", title: "Lions in Serengeti", src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=400&fit=crop" },
  { id: 2, category: "wildlife", title: "African Elephant", src: "https://plus.unsplash.com/premium_photo-1661810056990-57be781caa2d?w=500&h=400&fit=crop" },
  { id: 3, category: "destinations", title: "Ngorongoro Crater", src: "https://images.unsplash.com/photo-1741850820302-64d2d4b9370e?w=500&h=400&fit=crop" },
  { id: 4, category: "beach", title: "Zanzibar Sunset", src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=400&fit=crop" },
  { id: 5, category: "safari", title: "Giraffes", src: "https://images.unsplash.com/photo-1700221824708-012001e5ccb8?w=500&h=400&fit=crop" },
  { id: 6, category: "wildlife", title: "Leopard", src: "https://plus.unsplash.com/premium_photo-1661837277372-1cd072f18ae1?w=500&h=400&fit=crop" },
];

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Photo Gallery — LegadoSafaris" },
      { name: "description", content: "Stunning photography from our safari adventures across Tanzania." },
      { property: "og:title", content: "Photo Gallery — LegadoSafaris" },
      { property: "og:description", content: "Stunning photography from our safari adventures across Tanzania." },
    ],
  }),
});

function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = ["all", ...Array.from(new Set(images.map((img) => img.category)))];
  const filtered = selectedCategory === "all" ? images : images.filter((img) => img.category === selectedCategory);

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wide mb-2">Visual Stories</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-display)] mb-4">Photo Gallery</h1>
          <p className="text-muted-foreground">Explore stunning photography from our safari adventures across Tanzania.</p>
        </div>

        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {categories.map((cat) => (
            <Button key={cat} variant="outline" size="sm" onClick={() => setSelectedCategory(cat)} className={selectedCategory === cat ? "bg-safari-gradient text-primary-foreground" : ""}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((image, index) => (
            <motion.div key={image.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: index * 0.05 }} viewport={{ once: true }} className="group relative rounded-xl overflow-hidden aspect-[4/3]">
              <img src={image.src} alt={image.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end">
                <p className="text-primary-foreground font-semibold p-4 translate-y-full group-hover:translate-y-0 transition-transform">{image.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12"><p className="text-muted-foreground">No images found in this category.</p></div>
        )}
      </div>
    </div>
  );
}
