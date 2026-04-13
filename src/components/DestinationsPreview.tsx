import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";

const destinations = [
  { name: "Serengeti National Park", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=400&fit=crop", desc: "Witness the Great Migration across endless plains", slug: "serengeti-national-park" },
  { name: "Ngorongoro Crater", image: "https://images.unsplash.com/photo-1741850820302-64d2d4b9370e?w=500&h=400&fit=crop", desc: "The world's largest intact volcanic caldera", slug: "ngorongoro-crater" },
  { name: "Mount Kilimanjaro", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop", desc: "Africa's highest peak and a climber's dream", slug: "mount-kilimanjaro" },
  { name: "Zanzibar", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=400&fit=crop", desc: "Tropical paradise with turquoise waters", slug: "zanzibar-archipelago" },
  { name: "Tarangire National Park", image: "https://images.unsplash.com/photo-1700221824708-012001e5ccb8?w=500&h=400&fit=crop", desc: "Ancient baobabs and elephant herds", slug: "tarangire-national-park" },
  { name: "Lake Manyara", image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=500&h=400&fit=crop", desc: "Flamingos, tree-climbing lions and lush forests", slug: "lake-manyara-national-park" },
];

const DestinationsPreview = () => {
  const { t } = useLocale();

  return (
    <section className="py-20 bg-safari-sand" aria-labelledby="destinations-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wide mb-2">{t("dest.label")}</p>
          <h2 id="destinations-heading" className="text-3xl md:text-4xl font-bold font-[var(--font-display)]">{t("dest.title")}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to="/destinations/$slug" params={{ slug: d.slug }} className="group block rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow bg-card focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
                <div className="relative h-56 overflow-hidden">
                  <img src={d.image} alt={`${d.name} — ${d.desc}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-primary-foreground text-sm bg-foreground/40 backdrop-blur-sm px-2 py-1 rounded-full">
                    <MapPin className="h-3 w-3" aria-hidden="true" /> <span>Tanzania</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1 font-[var(--font-display)]">{d.name}</h3>
                  <p className="text-muted-foreground text-sm">{d.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" size="lg">
            <Link to="/destinations">{t("dest.viewAll")} <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DestinationsPreview;
