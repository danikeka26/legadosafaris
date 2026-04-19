import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Users, Star, Check, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";
import StickyBookCTA from "@/components/cinema/StickyBookCTA";
import packagesHero from "@/assets/route-hero-packages.jpg";

const packages = [
  { id: "1", name: "Serengeti Migration Safari", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&q=85&fit=crop", days: 5, price: 2500, group: 8, rating: 4.9, difficulty: "Easy", desc: "Witness the Great Migration across the Serengeti. Game drives, luxury camping, and unforgettable wildlife encounters.", included: ["Airport transfers", "All meals", "Game drives", "Camping accommodation", "Park fees", "Professional guide"] },
  { id: "2", name: "Kilimanjaro Summit Trek", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85&fit=crop", days: 7, price: 3200, group: 10, rating: 4.8, difficulty: "Challenging", desc: "Conquer Africa's highest peak via the Machame route. Trek through 5 climate zones to the summit.", included: ["Mountain guides & porters", "All meals on mountain", "Camping gear", "Park fees", "Airport transfers", "Certificate"] },
  { id: "3", name: "Zanzibar Beach & Culture", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85&fit=crop", days: 4, price: 1800, group: 12, rating: 4.7, difficulty: "Easy", desc: "Relax on pristine beaches, explore Stone Town, and discover spice plantations.", included: ["Hotel accommodation", "Breakfast daily", "Stone Town tour", "Spice tour", "Snorkeling trip", "Airport transfers"] },
  { id: "4", name: "Northern Circuit Safari", image: "https://images.unsplash.com/photo-1741850820302-64d2d4b9370e?w=1600&q=85&fit=crop", days: 6, price: 3500, group: 6, rating: 4.9, difficulty: "Moderate", desc: "Complete northern circuit covering Tarangire, Ngorongoro Crater, and Serengeti.", included: ["All meals", "Lodge accommodation", "Game drives", "Park fees", "Professional guide", "Crater tour"] },
  { id: "5", name: "Tarangire & Manyara Explorer", image: "https://images.unsplash.com/photo-1700221824708-012001e5ccb8?w=1600&q=85&fit=crop", days: 3, price: 1500, group: 8, rating: 4.6, difficulty: "Easy", desc: "Short safari exploring Tarangire's elephants and baobabs, and Lake Manyara's tree-climbing lions.", included: ["All meals", "Lodge accommodation", "Game drives", "Park fees", "Professional guide"] },
  { id: "6", name: "Ultimate Tanzania Experience", image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1600&q=85&fit=crop", days: 14, price: 6500, group: 6, rating: 5.0, difficulty: "Moderate", desc: "The complete Tanzania adventure: Serengeti, Ngorongoro, Kilimanjaro trek, and Zanzibar beach.", included: ["All accommodation", "All meals", "All activities", "Internal flights", "Park fees", "Professional guides"] },
];

export const Route = createFileRoute("/packages")({
  component: PackagesPage,
  head: () => ({
    meta: [
      { title: "Tour Packages — LegadoSafaris" },
      { name: "description", content: "Browse curated cinematic safari packages and adventure tours across Tanzania." },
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

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      setCanLeft(el.scrollLeft > 4);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
      const cardW = el.clientWidth * 0.92;
      const idx = Math.round(el.scrollLeft / Math.max(cardW, 1));
      setActiveDot(Math.min(filtered.length - 1, Math.max(0, idx)));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [filter, filtered.length]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const w = el.clientWidth * 0.85;
    el.scrollBy({ left: dir === "left" ? -w : w, behavior: "smooth" });
  };

  const scrollToCard = (i: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelectorAll<HTMLElement>("[data-pkg-card]")[i];
    if (card) card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  const featured = filtered[0];

  return (
    <main className="cinema-section">
      {/* Cinematic hero strip */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50 animate-slow-zoom"
          style={{ backgroundImage: `url(${packagesHero})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-72 bg-cinema-ember opacity-50" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <p className="text-cinema-gold font-semibold text-xs sm:text-sm uppercase tracking-[0.4em] mb-4">
              {t("packages.label")}
            </p>
            <h1 className="text-editorial text-5xl sm:text-6xl md:text-7xl font-bold text-white italic mb-5">
              {t("packages.title")}
            </h1>
            <p className="text-white/75 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              {t("packages.subtitle")}
            </p>
          </RevealOnScroll>

          {/* Filters */}
          <RevealOnScroll delay={150}>
            <div className="flex justify-center gap-2 mt-10 flex-wrap" role="group" aria-label="Filter by difficulty">
              {Object.entries(filterKeys).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all min-h-[40px] focus-ring-cinema ${
                    filter === key
                      ? "bg-safari-gradient text-white shadow-glow-gold"
                      : "glass-panel text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Carousel arrows */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end gap-3 mb-4" data-lenis-prevent>
        <button
          onClick={() => scroll("left")}
          disabled={!canLeft}
          aria-label="Previous packages"
          className="glass-panel-strong rounded-full p-3 text-white transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed focus-ring-cinema"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => scroll("right")}
          disabled={!canRight}
          aria-label="Next packages"
          className="glass-panel-strong rounded-full p-3 text-white transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed focus-ring-cinema"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Horizontal snap carousel */}
      <div
        ref={scrollerRef}
        className="snap-x-mandatory no-scrollbar overflow-x-auto overflow-y-hidden pb-12"
        data-lenis-prevent
      >
        <div className="flex gap-6 px-4 sm:px-6 lg:px-8">
          <div className="shrink-0 hidden lg:block" style={{ width: "calc((100vw - 1280px) / 2)" }} />
          {filtered.map((p, i) => (
            <RevealOnScroll
              key={p.id}
              delay={i * 100}
              className="snap-start shrink-0 w-[92vw] sm:w-[60vw] md:w-[480px] lg:w-[560px]"
            >
              <article data-pkg-card className="group relative aspect-[3/4] md:aspect-[4/5] rounded-3xl overflow-hidden glass-panel glow-hover">
                <img
                  src={p.image}
                  alt={`${p.name} — ${p.desc}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
                  loading="lazy"
                  sizes="(max-width: 768px) 85vw, 560px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/15" />

                {/* Top tags */}
                <div className="absolute top-5 left-5 glass-panel-strong text-cinema-gold text-[10px] uppercase tracking-[0.25em] px-3 py-1.5 rounded-full font-semibold">
                  {p.difficulty}
                </div>
                <div className="absolute top-5 right-5 glass-panel-strong text-white px-4 py-2.5 rounded-2xl">
                  <div className="text-[10px] uppercase tracking-widest text-white/60 leading-none">
                    {t("pkg.from")}
                  </div>
                  <div className="text-lg md:text-xl font-bold leading-tight text-cinema-gold">
                    {formatPrice(p.price)}
                  </div>
                </div>

                {/* Bottom content */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <h2 className="text-editorial text-white text-3xl md:text-4xl font-bold mb-3 italic">
                    {p.name}
                  </h2>
                  <p className="text-white/75 text-sm md:text-base mb-5 max-w-md font-light leading-relaxed">
                    {p.desc}
                  </p>
                  <div className="flex items-center gap-5 text-xs text-white/70 mb-5">
                    <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" /> {p.days} {t("pkg.days")}</span>
                    <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" aria-hidden="true" /> {t("pkg.max")} {p.group}</span>
                    <span className="flex items-center gap-1.5"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" /> {p.rating}</span>
                  </div>

                  <div className="mb-5">
                    <p className="text-[10px] uppercase tracking-widest text-cinema-gold mb-2 font-semibold">{t("packages.included")}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                      {p.included.slice(0, 4).map((item) => (
                        <span key={item} className="text-xs text-white/80 flex items-center gap-1">
                          <Check className="h-3 w-3 text-cinema-gold" aria-hidden="true" />{item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button
                    asChild
                    className="w-full bg-safari-gradient text-white border-0 rounded-full min-h-[48px] font-semibold tracking-wide shadow-glow-gold"
                  >
                    <Link to="/booking/$packageId" params={{ packageId: p.id }}>
                      {t("packages.bookNow")} <ArrowRight className="h-4 w-4 ml-1" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            </RevealOnScroll>
          ))}
          <div className="shrink-0 hidden lg:block" style={{ width: "calc((100vw - 1280px) / 2)" }} />
        </div>
      </div>

      {/* Mobile swipe-hint dot pagination */}
      <div className="md:hidden flex justify-center gap-2 mt-1 mb-8 px-4">
        {filtered.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToCard(i)}
            className="h-2 rounded-full transition-all duration-300 focus-ring-cinema"
            style={{
              width: i === activeDot ? "26px" : "8px",
              background:
                i === activeDot ? "var(--color-safari-gold)" : "rgba(255,255,255,0.35)",
            }}
            aria-label={`Go to package ${i + 1}`}
          />
        ))}
      </div>

      {/* Custom CTA — sunset gradient finale */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-cinema-sunset opacity-90" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <RevealOnScroll>
            <p className="text-white/90 uppercase tracking-[0.4em] text-xs font-semibold mb-4">
              Bespoke
            </p>
            <h2 className="text-editorial text-3xl md:text-5xl font-bold text-white italic mb-5">
              {t("packages.customCta")}
            </h2>
            <Button
              asChild
              size="lg"
              className="bg-white text-stone-900 hover:bg-white/90 rounded-full px-8 min-h-[56px] font-semibold shadow-2xl"
            >
              <Link to="/custom-package">{t("packages.buildCustom")}</Link>
            </Button>
          </RevealOnScroll>
        </div>
      </section>

      {/* Sticky bottom Book CTA — appears after hero */}
      {featured && (
        <StickyBookCTA
          to="/booking/$packageId"
          params={{ packageId: featured.id }}
          label={featured.name}
          subLabel={`${featured.days} ${t("pkg.days")} · ${formatPrice(featured.price)}`}
          ctaText={t("packages.bookNow")}
          appearAfter={500}
        />
      )}
    </main>
  );
}
