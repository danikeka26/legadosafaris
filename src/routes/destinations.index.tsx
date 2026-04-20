import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, ArrowUpRight } from "lucide-react";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";
import destinationsHero from "@/assets/route-hero-destinations.jpg";
import kilimanjaroImg from "@/assets/destination-kilimanjaro.jpg";

const allDestinations = [
  { name: "Serengeti National Park", slug: "serengeti-national-park", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&h=1200&q=85&fit=crop", desc: "Witness the Great Migration — over 1.5 million wildebeest crossing endless plains. Home to the Big Five and spectacular sunsets.", category: "National Park", highlights: ["Great Migration", "Big Five", "Hot Air Balloons"] },
  { name: "Ngorongoro Crater", slug: "ngorongoro-crater", image: "https://images.unsplash.com/photo-1741850820302-64d2d4b9370e?w=1600&h=1200&q=85&fit=crop", desc: "The world's largest intact volcanic caldera, teeming with wildlife. A UNESCO World Heritage Site with breathtaking scenery.", category: "Conservation Area", highlights: ["UNESCO Site", "Crater Floor Safari", "Maasai Culture"] },
  { name: "Mount Kilimanjaro", slug: "mount-kilimanjaro", image: kilimanjaroImg, desc: "Africa's highest peak at 5,895m. Multiple routes through rainforest, moorland, and alpine desert to the snow-capped summit.", category: "Mountain", highlights: ["Summit Trek", "5 Climate Zones", "Roof of Africa"] },
  { name: "Zanzibar Archipelago", slug: "zanzibar-archipelago", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=1200&q=85&fit=crop", desc: "Tropical paradise with crystal waters, white sand beaches, historic Stone Town, and aromatic spice plantations.", category: "Island", highlights: ["Stone Town", "Spice Tours", "Diving & Snorkeling"] },
  { name: "Tarangire National Park", slug: "tarangire-national-park", image: "https://images.unsplash.com/photo-1700221824708-012001e5ccb8?w=1600&h=1200&q=85&fit=crop", desc: "Famous for ancient baobab trees and large elephant herds. Less crowded than Serengeti with equally stunning wildlife.", category: "National Park", highlights: ["Elephant Herds", "Baobab Trees", "Bird Watching"] },
  { name: "Lake Manyara National Park", slug: "lake-manyara-national-park", image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1600&h=1200&q=85&fit=crop", desc: "Compact park known for tree-climbing lions, flamingo-filled lakes, and lush groundwater forests.", category: "National Park", highlights: ["Tree-climbing Lions", "Flamingos", "Night Safari"] },
];

export const Route = createFileRoute("/destinations/")({
  component: DestinationsPage,
  head: () => ({
    meta: [
      { title: "Destinations — LegadoSafaris" },
      { name: "description", content: "Explore Tanzania's top safari destinations including Serengeti, Ngorongoro, Kilimanjaro, Zanzibar, and more." },
      { property: "og:title", content: "Destinations — LegadoSafaris" },
      { property: "og:description", content: "Explore Tanzania's top safari destinations." },
    ],
  }),
});

function DestinationsPage() {
  return (
    <main className="cinema-section">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55 animate-slow-zoom"
          style={{ backgroundImage: `url(${destinationsHero})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-72 bg-cinema-ember opacity-50" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <RevealOnScroll>
            <p className="text-cinema-gold uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4">Discover</p>
            <h1 className="text-editorial text-5xl sm:text-6xl md:text-7xl font-bold text-white italic mb-5">
              Tanzania Destinations
            </h1>
            <p className="text-white/75 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              From vast savannas to tropical islands, explore the best of Tanzania's natural wonders and cultural heritage.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Editorial grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {allDestinations.map((d, i) => (
              <RevealOnScroll
                key={d.slug}
                delay={i * 80}
                className={i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}
              >
                <Link
                  to="/destinations/$slug"
                  params={{ slug: d.slug }}
                  className="group block relative overflow-hidden rounded-3xl glass-panel glow-hover focus-ring-cinema h-full"
                  aria-label={`Explore ${d.name}`}
                >
                  <div className={`relative overflow-hidden bg-cinema-bg ${i === 0 ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/5]"}`}>
                    <img
                      src={d.image}
                      alt={`${d.name} — ${d.category} in Tanzania`}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = destinationsHero; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

                    <div className="absolute top-4 left-4 glass-panel-strong text-cinema-gold text-[10px] uppercase tracking-[0.25em] px-3 py-1.5 rounded-full font-semibold">
                      {d.category}
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                      <div className="flex items-center gap-1.5 text-cinema-gold text-xs uppercase tracking-widest mb-3 font-semibold">
                        <MapPin className="h-3 w-3" aria-hidden="true" /> Tanzania
                      </div>
                      <h2 className={`text-editorial text-white font-bold mb-3 italic ${i === 0 ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"}`}>
                        {d.name}
                      </h2>
                      <p className="text-white/75 text-sm font-light leading-relaxed mb-4 line-clamp-3 max-w-md">
                        {d.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {d.highlights.slice(0, i === 0 ? 3 : 2).map((h) => (
                          <span key={h} className="text-[10px] uppercase tracking-wider glass-panel text-white/90 px-2.5 py-1 rounded-full">
                            {h}
                          </span>
                        ))}
                      </div>
                      <div className="inline-flex items-center gap-2 text-cinema-gold text-sm font-semibold tracking-wide group-hover:gap-3 transition-all">
                        Explore
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
