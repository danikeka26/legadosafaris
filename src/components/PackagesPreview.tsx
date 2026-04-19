import { useRef, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Clock, Users, Star, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";

const packages = [
  {
    name: "Serengeti Migration Safari",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&q=85&fit=crop",
    days: 5,
    price: 2500,
    group: 8,
    rating: 4.9,
    id: "1",
    tag: "Most Popular",
    desc: "Witness the great migration thunder across endless plains.",
  },
  {
    name: "Kilimanjaro Summit Trek",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=85&fit=crop",
    days: 7,
    price: 3200,
    group: 10,
    rating: 4.8,
    id: "2",
    tag: "Iconic",
    desc: "Stand atop Africa's roof — five climate zones, one summit.",
  },
  {
    name: "Zanzibar Beach & Culture",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85&fit=crop",
    days: 4,
    price: 1800,
    group: 12,
    rating: 4.7,
    id: "3",
    tag: "Bush + Beach",
    desc: "Turquoise water, spice markets, and Stone Town's living history.",
  },
];

const PackagesPreview = () => {
  const { t, formatPrice } = useLocale();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      setCanScrollLeft(el.scrollLeft > 4);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
      // Approx active card index based on scroll position
      const cardW = el.clientWidth * 0.92;
      const idx = Math.round(el.scrollLeft / Math.max(cardW, 1));
      setActiveDot(Math.min(packages.length - 1, Math.max(0, idx)));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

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

  return (
    <section
      className="relative cinema-section py-28 md:py-36 overflow-hidden"
      aria-labelledby="packages-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16">
        <RevealOnScroll className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-cinema-gold font-semibold text-xs sm:text-sm uppercase tracking-[0.4em] mb-4">
              {t("pkg.label")}
            </p>
            <h2
              id="packages-heading"
              className="text-editorial text-4xl sm:text-5xl md:text-6xl font-bold text-white italic"
            >
              {t("pkg.title")}
            </h2>
          </div>

          {/* Desktop arrows */}
          <div className="hidden md:flex gap-3" data-lenis-prevent>
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Previous packages"
              className="glass-panel-strong rounded-full p-3 text-white transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed focus-ring-cinema"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Next packages"
              className="glass-panel-strong rounded-full p-3 text-white transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed focus-ring-cinema"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </RevealOnScroll>
      </div>

      {/* Horizontal snap scroller */}
      <div
        ref={scrollerRef}
        className="snap-x-mandatory no-scrollbar overflow-x-auto overflow-y-hidden"
        data-lenis-prevent
      >
        <div className="flex gap-6 px-4 sm:px-6 lg:px-8 pb-8">
          {/* leading spacer for centering on large viewports */}
          <div className="shrink-0 hidden lg:block" style={{ width: "calc((100vw - 1280px) / 2)" }} />
          {packages.map((p, i) => (
            <RevealOnScroll
              key={p.id}
              delay={i * 120}
              className="snap-start shrink-0 w-[92vw] sm:w-[60vw] md:w-[480px] lg:w-[560px]"
            >
              <Link
                to="/booking/$packageId"
                params={{ packageId: p.id }}
                data-pkg-card
                className="group block relative aspect-[3/4] md:aspect-[4/5] rounded-3xl overflow-hidden glow-hover focus-ring-cinema"
                aria-label={`Explore ${p.name} — ${p.days} day safari from ${formatPrice(p.price)}`}
              >
                {/* Background image with parallax-style zoom on hover */}
                <img
                  src={p.image}
                  alt={`${p.name} — ${p.days} day safari package`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
                  loading="lazy"
                  sizes="(max-width: 768px) 85vw, 560px"
                />
                {/* Multi-stop overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20" />

                {/* Top-left tag */}
                <div className="absolute top-5 left-5 glass-panel-strong text-cinema-gold text-[10px] uppercase tracking-[0.25em] px-3 py-1.5 rounded-full font-semibold">
                  {p.tag}
                </div>

                {/* Top-right floating glass price */}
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
                  <h3 className="text-editorial text-white text-3xl md:text-4xl font-bold mb-3 italic">
                    {p.name}
                  </h3>
                  <p className="text-white/75 text-sm md:text-base mb-5 max-w-md font-light leading-relaxed">
                    {p.desc}
                  </p>

                  <div className="flex items-center gap-5 text-xs text-white/70 mb-5">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {p.days} {t("pkg.days")}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("pkg.max")} {p.group}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Star
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                      {p.rating}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 text-cinema-gold font-semibold text-sm tracking-wide group-hover:gap-3 transition-all">
                    Explore Experience
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
          {/* trailing spacer */}
          <div className="shrink-0 hidden lg:block" style={{ width: "calc((100vw - 1280px) / 2)" }} />
        </div>
      </div>

      {/* Mobile swipe-hint dot pagination */}
      <div className="md:hidden flex justify-center gap-2 mt-2 mb-2" aria-hidden="true">
        {packages.map((_, i) => (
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

      <div className="text-center mt-10">
        <Button
          asChild
          variant="outline"
          size="lg"
          className="glass-panel-strong text-white border-white/20 hover:border-cinema-gold hover:bg-white/10 rounded-full px-8 min-h-[52px]"
        >
          <Link to="/packages">
            {t("pkg.viewAll")} <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default PackagesPreview;
