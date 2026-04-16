import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";

const destinations = [
  {
    id: "serengeti-national-park",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80&fit=crop",
    nameKey: "Serengeti National Park",
    regionKey: "Northern Tanzania",
    rating: 4.9,
    reviewCount: 847,
    highlightKeys: ["Great Migration", "Big Five", "Endless Plains"],
    bestMonths: "Jun–Oct",
  },
  {
    id: "zanzibar-archipelago",
    image: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=800&q=80&fit=crop",
    nameKey: "Zanzibar",
    regionKey: "Zanzibar Archipelago",
    rating: 4.8,
    reviewCount: 623,
    highlightKeys: ["Turquoise Waters", "Stone Town", "Spice Tours"],
    bestMonths: "Jun–Oct",
  },
  {
    id: "ngorongoro-crater",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80&fit=crop",
    nameKey: "Ngorongoro Crater",
    regionKey: "Northern Tanzania",
    rating: 4.9,
    reviewCount: 512,
    highlightKeys: ["Wildlife Density", "Caldera Views", "Black Rhino"],
    bestMonths: "Year-round",
  },
  {
    id: "mount-kilimanjaro",
    image: "https://images.unsplash.com/photo-1609198093458-45caab014420?w=800&q=80&fit=crop",
    nameKey: "Mount Kilimanjaro",
    regionKey: "Northern Tanzania",
    rating: 4.8,
    reviewCount: 389,
    highlightKeys: ["Africa's Highest Peak", "Glaciers", "Multiple Routes"],
    bestMonths: "Jan–Mar, Jun–Oct",
  },
];

const DestinationsPreview = () => {
  const { t } = useLocale();

  return (
    <section className="py-20 bg-background" aria-labelledby="destinations-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2"
          >
            {t("dest.label")}
          </motion.p>
          <motion.h2
            id="destinations-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-foreground"
          >
            {t("dest.title")}
          </motion.h2>
        </div>

        {/* Responsive grid with aspect-ratio images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, i) => (
            <motion.article
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Image with aspect-ratio for responsive layout */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dest.image}
                  alt={`${dest.nameKey} — safari destination in ${dest.regionKey}`}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {/* Rating badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span>{dest.rating}</span>
                </div>
                {/* Location */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{dest.regionKey}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-foreground text-base mb-2">{dest.nameKey}</h3>

                {/* Highlights */}
                <div className="mb-3">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5">
                    {t("dest.highlights")}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {dest.highlightKeys.map((h) => (
                      <span key={h} className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-800">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Best time */}
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>{t("dest.bestTime")}: {dest.bestMonths}</span>
                </div>

                <Link
                  to="/destinations/$slug"
                  params={{ slug: dest.id }}
                  className="flex items-center justify-center w-full text-sm font-medium text-amber-600 hover:text-amber-700 border border-amber-200 hover:border-amber-400 hover:bg-amber-50 rounded-lg py-2 transition-colors"
                >
                  {t("dest.explore")} →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-10">
          <Button asChild variant="outline" size="lg">
            <Link to="/destinations">{t("dest.viewAll")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DestinationsPreview;
