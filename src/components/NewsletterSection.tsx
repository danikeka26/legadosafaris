import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLocale } from "@/hooks/useLocale";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { t } = useLocale();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    const { error } = await supabase.from("newsletter_subscribers").insert({ email });
    setLoading(false);
    if (error) {
      if (error.code === "23505") toast.info("You're already subscribed!");
      else toast.error("Something went wrong. Try again.");
    } else {
      toast.success("Welcome! You're now subscribed.");
      setEmail("");
    }
  };

  return (
    <section className="py-20 bg-safari-gradient" aria-labelledby="newsletter-heading">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 id="newsletter-heading" className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 font-[var(--font-display)]">{t("news.title")}</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
            {t("news.desc")}
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" aria-label="Newsletter signup">
            <Input
              type="email"
              placeholder={t("news.placeholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-primary-foreground/20 border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50"
              required
              aria-label="Email address"
            />
            <Button type="submit" disabled={loading} variant="secondary" className="shrink-0">
              <Send className="h-4 w-4 mr-2" aria-hidden="true" /> {t("news.cta")}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
