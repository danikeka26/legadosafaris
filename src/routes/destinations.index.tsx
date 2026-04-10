import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const allDestinations = [
  { name: "Serengeti National Park", slug: "serengeti-national-park", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop", desc: "Witness the Great Migration — over 1.5 million wildebeest crossing endless plains. Home to the Big Five and spectacular sunsets.", category: "National Park", highlights: ["Great Migration", "Big Five", "Hot Air Balloons"] },
  { name: "Ngorongoro Crater", slug: "ngorongoro-crater", image: "https://images.unsplash.com/photo-1741850820302-64d2d4b9370e?w=600&h=400&fit=crop", desc: "The world's largest intact volcanic caldera, teeming with wildlife. A UNESCO World Heritage Site with breathtaking scenery.", category: "Conservation Area", highlights: ["UNESCO Site", "Crater Floor Safari", "Maasai Culture"] },
  { name: "Mount Kilimanjaro", slug: "mount-kilimanjaro", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop", desc: "Africa's highest peak at 5,895m. Multiple routes through rainforest, moorland, and alpine desert to the snow-capped summit.", category: "Mountain", highlights: ["Summit Trek", "5 Climate Zones", "Roof of Africa"] },
  { name: "Zanzibar Archipelago", slug: "zanzibar-archipelago", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop", desc: "Tropical paradise with crystal waters, white sand beaches, historic Stone Town, and aromatic spice plantations.", category: "Island", highlights: ["Stone Town", "Spice Tours", "Diving & Snorkeling"] },
  { name: "Tarangire National Park", slug: "tarangire-national-park", image: "https://images.unsplash.com/photo-1700221824708-012001e5ccb8?w=600&h=400&fit=crop", desc: "Famous for ancient baobab trees and large elephant herds. Less crowded than Serengeti with equally stunning wildlife.", category: "National Park", highlights: ["Elephant Herds", "Baobab Trees", "Bird Watching"] },
  { name: "Lake Manyara National Park", slug: "lake-manyara-national-park", image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&h=400&fit=crop", desc: "Compact park known for tree-climbing lions, flamingo-filled lakes, and lush groundwater forests.", category: "National Park", highlights: ["Tree-climbing Lions", "Flamingos", "Night Safari"] },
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
    <div className="pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wide mb-2">Discover</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-display)] mb-4">Tanzania Destinations</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From vast savannas to tropical islands, explore the best of Tanzania's natural wonders and cultural heritage.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {allDestinations.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link to="/destinations/$slug" params={{ slug: d.slug }} className="block rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow bg-card">
                <div className="relative h-64 overflow-hidden">
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-safari-gradient text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">{d.category}</div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-primary-foreground text-sm bg-foreground/40 backdrop-blur-sm px-2 py-1 rounded-full">
                    <MapPin className="h-3 w-3" /> Tanzania
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="font-bold text-xl mb-2 font-[var(--font-display)]">{d.name}</h2>
                  <p className="text-muted-foreground text-sm mb-4">{d.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {d.highlights.map((h) => (
                      <span key={h} className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full">{h}</span>
                    ))}
                  </div>
                  <Button variant="link" className="mt-3 p-0 text-primary">Explore Details →</Button>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
