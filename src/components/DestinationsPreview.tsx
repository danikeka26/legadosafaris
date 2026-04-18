import { Link } from "@tanstack/react-router";
import { MapPin, Star, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";

const destinations = [
  {
    id: "serengeti-national-park",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=85&fit=crop",
    nameKey: "Serengeti National Park",
    regionKey: "Northern Tanzania",
    rating: 4.9,
    reviewCount: 847,
    highlightKeys: ["Great Migration", "Big Five", "Endless Plains"],
    bestMonths: "Jun–Oct",
  },
  {
    id: "zanzibar-archipelago",
    image: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=1200&q=85&fit=crop",
    nameKey: "Zanzibar",
    regionKey: "Zanzibar Archipelago",
    rating: 4.8,
    reviewCount: 623,
    highlightKeys: ["Turquoise Waters", "Stone Town", "Spice Tours"],
    bestMonths: "Jun–Oct",
  },
  {
    id: "ngorongoro-crater",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=85&fit=crop",
    nameKey: "Ngorongoro Crater",
    regionKey: "Northern Tanzania",
    rating: 4.9,
    reviewCount: 512,
    highlightKeys: ["Wildlife Density", "Caldera Views", "Black Rhino"],
    bestMonths: "Year-round",
  },
  {
    id: "mount-kilimanjaro",
    image: "https://images.unsplash.com/photo-1609198093458-45caab014420?w=1200&q=85&fit=crop",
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
    <section
      className="relative cinema-section py-28 md:py-36 overflow-hidden"
      aria-labelledby="destinations-heading"
    >
      {/* Subtle ember glow at top */}
      <div className="absolute inset-x-0 top-0 h-96 bg-cinema-ember opacity-50" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center mb-16 md:mb-20">
          <p className="text-cinema-gold font-semibold text-xs sm:text-sm uppercase tracking-[0.4em] mb-4">
            {t("dest.label")}
          </p>
          <h2
            id="destinations-heading"
            className="text-editorial text-4xl sm:text-5xl md:text-6xl font-bold text-white italic"
          >
            {t("dest.title")}
          </h2>
        </RevealOnScroll>

        {/* Editorial asymmetric grid — first card spans wider on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {destinations.map((dest, i) => (
            <RevealOnScroll
              key={dest.id}
              delay={i * 100}
              className={i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}
            >
              <Link
                to="/destinations/$slug"
                params={{ slug: dest.id }}
                className="group relative block overflow-hidden rounded-3xl glass-panel glow-hover focus-ring-cinema h-full"
                aria-label={`Explore ${dest.nameKey}`}
              >
                <div
                  className={`relative overflow-hidden ${
                    i === 0 ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/5]"
                  }`}
                >
                  <img
                    src={dest.image}
                    alt={`${dest.nameKey} — safari destination in ${dest.regionKey}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Cinematic darken overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

                  {/* Top-right rating */}
                  <div className="absolute top-4 right-4 glass-panel-strong text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                    <span className="font-semibold">{dest.rating}</span>
                    <span className="text-white/60">({dest.reviewCount})</span>
                  </div>

                  {/* Bottom content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="flex items-center gap-1.5 text-cinema-gold text-xs uppercase tracking-widest mb-3 font-semibold">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      <span>{dest.regionKey}</span>
                    </div>
                    <h3
                      className={`text-editorial text-white font-bold mb-3 ${
                        i === 0 ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"
                      }`}
                    >
                      {dest.nameKey}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {dest.highlightKeys.slice(0, i === 0 ? 3 : 2).map((h) => (
                        <span
                          key={h}
                          className="text-[10px] uppercase tracking-wider glass-panel text-white/90 px-2.5 py-1 rounded-full"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="inline-flex items-center gap-2 text-cinema-gold text-sm font-semibold tracking-wide group-hover:gap-3 transition-all">
                      {t("dest.explore")}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="text-center mt-14" delay={300}>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="glass-panel-strong text-white border-white/20 hover:border-cinema-gold hover:bg-white/10 rounded-full px-8 min-h-[52px]"
          >
            <Link to="/destinations">{t("dest.viewAll")}</Link>
          </Button>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default DestinationsPreview;
