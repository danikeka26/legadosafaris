import { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    country: "🇬🇧 United Kingdom",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop&q=80",
    rating: 5,
    package: "Serengeti Migration Safari",
    text: "Witnessing the Great Migration was beyond anything I imagined. Our guide Juma was extraordinary — his knowledge of the Serengeti was encyclopedic. Every sunrise felt like a gift.",
  },
  {
    id: 2,
    name: "Hans K.",
    country: "🇩🇪 Germany",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&q=80",
    rating: 5,
    package: "Kilimanjaro Trek + Zanzibar",
    text: "Die Kombination aus Kilimanjaro-Besteigung und Zanzibar-Strand war perfekt. Das Team hat alles makellos organisiert. Unvergessliche Erfahrung — ich komme definitiv wieder!",
  },
  {
    id: 3,
    name: "Marie L.",
    country: "🇫🇷 France",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&h=160&fit=crop&q=80",
    rating: 5,
    package: "Ngorongoro & Serengeti",
    text: "Le cratère du Ngorongoro nous a laissés sans voix. Les lions, éléphants, et rhinocéros noirs en une seule journée ! Le service de LegadoSafaris est irréprochable.",
  },
  {
    id: 4,
    name: "Kenji T.",
    country: "🇯🇵 Japan",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&q=80",
    rating: 5,
    package: "Northern Circuit",
    text: "タンザニアのサファリは夢のようでした。ガイドのジョンはとても親切で、英語と少し日本語も話せました。一生の思い出になりました。",
  },
  {
    id: 5,
    name: "Amira H.",
    country: "🇦🇪 UAE",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&h=160&fit=crop&q=80",
    rating: 5,
    package: "Family Safari Tanzania",
    text: "تجربة لا تُنسى مع العائلة. الفريق كان رائعاً في التعامل مع الأطفال. سرنقيتي والحيوانات البرية فاقت كل توقعاتنا. شكراً جزيلاً!",
  },
  {
    id: 6,
    name: "Carlos R.",
    country: "🇪🇸 Spain",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&h=160&fit=crop&q=80",
    rating: 5,
    package: "Tanzania Bush & Beach",
    text: "Nunca olvidaré los amaneceres en el Serengeti ni las playas de Zanzíbar. Todo fue perfecto — los vehículos, los guías, los alojamientos. ¡Volveré sin duda!",
  },
];

const BG_IMAGE =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80&fit=crop";

const TestimonialsSection = () => {
  const { t } = useLocale();
  const [active, setActive] = useState(0);

  // Auto-advance every 7s, pause on user interaction implicit via setActive
  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  const current = testimonials[active];

  return (
    <section
      className="relative cinema-section py-28 md:py-36 overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Blurred safari background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMAGE})`, filter: "blur(28px)", transform: "scale(1.1)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/75" aria-hidden="true" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center mb-14">
          <p className="text-cinema-gold font-semibold text-xs sm:text-sm uppercase tracking-[0.4em] mb-4">
            {t("test.label")}
          </p>
          <h2
            id="testimonials-heading"
            className="text-editorial text-4xl sm:text-5xl md:text-6xl font-bold text-white italic"
          >
            {t("test.title")}
          </h2>
        </RevealOnScroll>

        {/* Editorial quote treatment */}
        <RevealOnScroll>
          <div className="relative">
            <Quote
              className="absolute -top-10 -left-2 md:-top-14 md:-left-6 h-24 md:h-32 w-24 md:w-32 text-cinema-gold/20"
              aria-hidden="true"
            />

            {/* Crossfade quote */}
            <div className="relative min-h-[280px] md:min-h-[240px]">
              {testimonials.map((item, i) => (
                <div
                  key={item.id}
                  className="absolute inset-0 transition-all duration-700 ease-out"
                  style={{
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? "translateY(0)" : "translateY(12px)",
                    pointerEvents: i === active ? "auto" : "none",
                  }}
                  aria-hidden={i !== active}
                >
                  <div className="flex gap-1 mb-5 justify-center" aria-label={`${item.rating} of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-amber-400 text-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="text-editorial text-white text-2xl md:text-3xl lg:text-4xl text-center font-light italic leading-snug max-w-4xl mx-auto">
                    "{item.text}"
                  </blockquote>
                </div>
              ))}
            </div>

            {/* Reviewer */}
            <div className="mt-10 flex flex-col items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-cinema-gold/40 blur-xl" aria-hidden="true" />
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="relative w-20 h-20 md:w-24 md:h-24 rounded-full object-cover ring-4 ring-cinema-gold/40 ring-offset-4 ring-offset-transparent"
                  loading="lazy"
                  width={96}
                  height={96}
                  key={current.id}
                />
              </div>
              <div className="text-center">
                <p className="text-white font-semibold text-base">{current.name}</p>
                <p className="text-white/60 text-sm mt-0.5">{current.country}</p>
                <p className="text-cinema-gold/90 text-xs uppercase tracking-widest mt-2">
                  {current.package} · {t("test.verified")}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 mt-10">
              <button
                onClick={() => setActive((v) => (v - 1 + testimonials.length) % testimonials.length)}
                className="glass-panel-strong rounded-full p-3 text-white hover:scale-110 transition-transform focus-ring-cinema"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex gap-2" role="tablist" aria-label="Testimonial selector">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className="h-1.5 rounded-full transition-all focus-ring-cinema"
                    style={{
                      width: i === active ? "32px" : "8px",
                      background: i === active ? "var(--color-safari-gold)" : "rgba(255,255,255,0.3)",
                    }}
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Show testimonial ${i + 1} of ${testimonials.length}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActive((v) => (v + 1) % testimonials.length)}
                className="glass-panel-strong rounded-full p-3 text-white hover:scale-110 transition-transform focus-ring-cinema"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default TestimonialsSection;
