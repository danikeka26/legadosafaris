import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    country: "🇬🇧 United Kingdom",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
    rating: 5,
    package: "Serengeti Migration Safari",
    text: "Witnessing the Great Migration was beyond anything I imagined. Our guide Juma was extraordinary — his knowledge of the Serengeti was encyclopedic. Every sunrise felt like a gift.",
  },
  {
    id: 2,
    name: "Hans K.",
    country: "🇩🇪 Germany",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80",
    rating: 5,
    package: "Kilimanjaro Trek + Zanzibar",
    text: "Die Kombination aus Kilimanjaro-Besteigung und Zanzibar-Strand war perfekt. Das Team hat alles makellos organisiert. Unvergessliche Erfahrung — ich komme definitiv wieder!",
  },
  {
    id: 3,
    name: "Marie L.",
    country: "🇫🇷 France",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80",
    rating: 5,
    package: "Ngorongoro & Serengeti",
    text: "Le cratère du Ngorongoro nous a laissés sans voix. Les lions, éléphants, et rhinocéros noirs en une seule journée ! Le service de LegadoSafaris est irréprochable.",
  },
  {
    id: 4,
    name: "Kenji T.",
    country: "🇯🇵 Japan",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80",
    rating: 5,
    package: "Northern Circuit",
    text: "タンザニアのサファリは夢のようでした。ガイドのジョンはとても親切で、英語と少し日本語も話せました。一生の思い出になりました。",
  },
  {
    id: 5,
    name: "Amira H.",
    country: "🇦🇪 UAE",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&q=80",
    rating: 5,
    package: "Family Safari Tanzania",
    text: "تجربة لا تُنسى مع العائلة. الفريق كان رائعاً في التعامل مع الأطفال. سرنقيتي والحيوانات البرية فاقت كل توقعاتنا. شكراً جزيلاً!",
  },
  {
    id: 6,
    name: "Carlos R.",
    country: "🇪🇸 Spain",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&q=80",
    rating: 5,
    package: "Tanzania Bush & Beach",
    text: "Nunca olvidaré los amaneceres en el Serengeti ni las playas de Zanzíbar. Todo fue perfecto — los vehículos, los guías, los alojamientos. ¡Volveré sin duda!",
  },
];

const TestimonialsSection = () => {
  const { t } = useLocale();

  return (
    <section className="py-20 bg-stone-50 dark:bg-stone-900/30" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2"
          >
            {t("test.label")}
          </motion.p>
          <motion.h2
            id="testimonials-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-foreground"
          >
            {t("test.title")}
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-background rounded-2xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              {/* Quote icon */}
              <Quote className="h-8 w-8 text-amber-200 mb-3" aria-hidden="true" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-3" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-foreground/80 text-sm leading-relaxed mb-5 italic">
                "{item.text}"
              </p>

              {/* Package */}
              <p className="text-xs text-amber-600 font-medium mb-4 bg-amber-50 dark:bg-amber-950/30 inline-block px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                {item.package}
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                  width={40}
                  height={40}
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.country}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    {t("test.verified")}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
