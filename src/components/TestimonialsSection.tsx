import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLocale } from "@/hooks/useLocale";

const testimonials = [
  { name: "Sarah Johnson", country: "USA", rating: 5, comment: "An absolutely magical experience! The Serengeti sunrise and the incredible wildlife — our guide was phenomenal. This was a trip of a lifetime.", avatar: "SJ" },
  { name: "Marco Rossi", country: "Italy", rating: 5, comment: "Climbing Kilimanjaro with this team was unforgettable. Professional, supportive, and the views from the summit were breathtaking.", avatar: "MR" },
  { name: "Yuki Tanaka", country: "Japan", rating: 5, comment: "Zanzibar was paradise! The crystal clear waters, the spice tours, and the warm hospitality of the Tanzanian people made this perfect.", avatar: "YT" },
];

const TestimonialsSection = () => {
  const { t } = useLocale();

  return (
    <section className="py-20 bg-safari-sand" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wide mb-2">{t("test.label")}</p>
          <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-bold font-[var(--font-display)]">{t("test.title")}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <Quote className="h-8 w-8 text-primary/30 mb-4" aria-hidden="true" />
                  <blockquote className="text-muted-foreground italic flex-1 mb-4">"{review.comment}"</blockquote>
                  <div className="flex gap-1 mb-3" role="img" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-safari-gold text-safari-gold" aria-hidden="true" />
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-safari-gradient flex items-center justify-center text-primary-foreground font-semibold text-sm" aria-hidden="true">{review.avatar}</div>
                    <div>
                      <p className="font-semibold text-sm">{review.name}</p>
                      <p className="text-xs text-muted-foreground">{review.country}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
