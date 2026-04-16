import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Clock, Users, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/hooks/useLocale";

const packages = [
  { name: "Serengeti Migration Safari", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop", days: 5, price: 2500, group: 8, rating: 4.9, slug: "serengeti-migration", id: "1" },
  { name: "Kilimanjaro Summit Trek", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", days: 7, price: 3200, group: 10, rating: 4.8, slug: "kilimanjaro-summit", id: "2" },
  { name: "Zanzibar Beach & Culture", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop", days: 4, price: 1800, group: 12, rating: 4.7, slug: "zanzibar-beach", id: "3" },
];

const PackagesPreview = () => {
  const { t, formatPrice } = useLocale();

  return (
    <section className="py-20" aria-labelledby="packages-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wide mb-2">{t("pkg.label")}</p>
          <h2 id="packages-heading" className="text-3xl md:text-4xl font-bold font-[var(--font-display)]">{t("pkg.title")}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden group hover:shadow-xl transition-shadow">
                {/* Responsive aspect-ratio image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.name} — ${p.days} day safari package`}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 right-3 bg-safari-gradient text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold" aria-label={`Price: ${formatPrice(p.price)}`}>
                    {formatPrice(p.price)}
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-lg mb-3 font-[var(--font-display)]">{p.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden="true" /> {p.days} {t("pkg.days")}</span>
                    <span className="flex items-center gap-1"><Users className="h-4 w-4" aria-hidden="true" /> {t("pkg.max")} {p.group}</span>
                    <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-safari-gold text-safari-gold" aria-hidden="true" /> <span aria-label={`Rating ${p.rating} out of 5`}>{p.rating}</span></span>
                  </div>
                  <Button asChild className="w-full bg-safari-gradient text-primary-foreground">
                    <Link to="/booking/$packageId" params={{ packageId: p.id }}>{t("pkg.viewDetails")}</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" size="lg">
            <Link to="/packages">{t("pkg.viewAll")} <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PackagesPreview;
