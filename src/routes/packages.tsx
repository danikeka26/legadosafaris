import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Clock, Users, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/hooks/useLocale";

const packages = [
  { id: "1", name: "Serengeti Migration Safari", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop", days: 5, price: 2500, group: 8, rating: 4.9, difficulty: "Easy", desc: "Witness the Great Migration across the Serengeti. Game drives, luxury camping, and unforgettable wildlife encounters.", included: ["Airport transfers", "All meals", "Game drives", "Camping accommodation", "Park fees", "Professional guide"] },
  { id: "2", name: "Kilimanjaro Summit Trek", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop", days: 7, price: 3200, group: 10, rating: 4.8, difficulty: "Challenging", desc: "Conquer Africa's highest peak via the Machame route. Trek through 5 climate zones to the summit.", included: ["Mountain guides & porters", "All meals on mountain", "Camping gear", "Park fees", "Airport transfers", "Certificate"] },
  { id: "3", name: "Zanzibar Beach & Culture", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop", days: 4, price: 1800, group: 12, rating: 4.7, difficulty: "Easy", desc: "Relax on pristine beaches, explore Stone Town, and discover spice plantations.", included: ["Hotel accommodation", "Breakfast daily", "Stone Town tour", "Spice tour", "Snorkeling trip", "Airport transfers"] },
  { id: "4", name: "Northern Circuit Safari", image: "https://images.unsplash.com/photo-1741850820302-64d2d4b9370e?w=600&h=400&fit=crop", days: 6, price: 3500, group: 6, rating: 4.9, difficulty: "Moderate", desc: "Complete northern circuit covering Tarangire, Ngorongoro Crater, and Serengeti.", included: ["All meals", "Lodge accommodation", "Game drives", "Park fees", "Professional guide", "Crater tour"] },
  { id: "5", name: "Tarangire & Manyara Explorer", image: "https://images.unsplash.com/photo-1700221824708-012001e5ccb8?w=600&h=400&fit=crop", days: 3, price: 1500, group: 8, rating: 4.6, difficulty: "Easy", desc: "Short safari exploring Tarangire's elephants and baobabs, and Lake Manyara's tree-climbing lions.", included: ["All meals", "Lodge accommodation", "Game drives", "Park fees", "Professional guide"] },
  { id: "6", name: "Ultimate Tanzania Experience", image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&h=400&fit=crop", days: 14, price: 6500, group: 6, rating: 5.0, difficulty: "Moderate", desc: "The complete Tanzania adventure: Serengeti, Ngorongoro, Kilimanjaro trek, and Zanzibar beach.", included: ["All accommodation", "All meals", "All activities", "Internal flights", "Park fees", "Professional guides"] },
];

export const Route = createFileRoute("/packages")({
  component: PackagesPage,
  head: () => ({
    meta: [
      { title: "Tour Packages — LegadoSafaris" },
      { name: "description", content: "Browse curated safari packages and adventure tours across Tanzania." },
      { property: "og:title", content: "Tour Packages — LegadoSafaris" },
      { property: "og:description", content: "Browse curated safari packages and adventure tours across Tanzania." },
    ],
  }),
});

function PackagesPage() {
  const [filter, setFilter] = useState("all");
  const { t, formatPrice } = useLocale();
  const filtered = filter === "all" ? packages : packages.filter((p) => p.difficulty.toLowerCase() === filter);

  const filterKeys: Record<string, string> = {
    all: t("packages.all"),
    easy: t("packages.easy"),
    moderate: t("packages.moderate"),
    challenging: t("packages.challenging"),
  };

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wide mb-2">{t("packages.label")}</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-display)] mb-4">{t("packages.title")}</h1>
          <p className="text-muted-foreground">{t("packages.subtitle")}</p>
        </div>

        <div className="flex justify-center gap-2 mb-8 flex-wrap" role="group" aria-label="Filter by difficulty">
          {Object.entries(filterKeys).map(([key, label]) => (
            <Button key={key} variant="outline" size="sm" onClick={() => setFilter(key)} className={filter === key ? "bg-safari-gradient text-primary-foreground" : ""} aria-pressed={filter === key}>
              {label}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}>
              <Card className="overflow-hidden group hover:shadow-xl transition-shadow h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img src={p.image} alt={`${p.name} — ${p.desc}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <Badge className="absolute top-3 left-3 bg-primary">{p.difficulty}</Badge>
                  <div className="absolute top-3 right-3 bg-safari-gradient text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold" aria-label={`Price: ${formatPrice(p.price)}`}>
                    {formatPrice(p.price)}
                  </div>
                </div>
                <CardContent className="p-5 flex-1 flex flex-col">
                  <h3 className="font-semibold text-lg mb-2 font-[var(--font-display)]">{p.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3 flex-1">{p.desc}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden="true" /> {p.days} {t("pkg.days")}</span>
                    <span className="flex items-center gap-1"><Users className="h-4 w-4" aria-hidden="true" /> {t("pkg.max")} {p.group}</span>
                    <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-safari-gold text-safari-gold" aria-hidden="true" /> {p.rating}</span>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold mb-1">{t("packages.included")}</p>
                    <div className="flex flex-wrap gap-1">
                      {p.included.slice(0, 4).map((item) => (
                        <span key={item} className="text-xs text-muted-foreground flex items-center gap-1"><Check className="h-3 w-3 text-secondary" aria-hidden="true" />{item}</span>
                      ))}
                    </div>
                  </div>
                  <Button asChild className="w-full bg-safari-gradient text-primary-foreground">
                    <Link to="/booking/$packageId" params={{ packageId: p.id }}>{t("packages.bookNow")}</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 p-8 bg-accent rounded-xl">
          <p className="text-lg font-semibold mb-3">{t("packages.customCta")}</p>
          <Button asChild className="bg-safari-gradient text-primary-foreground">
            <Link to="/custom-package">{t("packages.buildCustom")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
