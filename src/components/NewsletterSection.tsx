import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";

const NewsletterSection = () => {
  const { t } = useLocale();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      // Replace with your actual newsletter subscription logic (e.g., Supabase or Mailchimp)
      await new Promise((r) => setTimeout(r, 900));
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="py-16 bg-amber-600" aria-labelledby="newsletter-heading">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            id="newsletter-heading"
            className="text-2xl sm:text-3xl font-bold text-white mb-3"
          >
            {t("news.title")}
          </h2>
          <p className="text-amber-100 mb-8 text-sm sm:text-base">
            {t("news.desc")}
          </p>

          {status === "success" ? (
            <div className="flex items-center justify-center gap-2 text-white text-lg font-medium" role="status">
              <CheckCircle className="h-6 w-6" aria-hidden="true" />
              <span>{t("news.success")}</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                {t("news.placeholder")}
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("news.placeholder")}
                required
                disabled={status === "loading"}
                className="flex-1 px-4 py-3 rounded-xl text-sm bg-white text-stone-800 placeholder:text-stone-400 border-0 outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-60 min-h-[48px]"
                aria-describedby={status === "error" ? "newsletter-error" : undefined}
              />
              <Button
                type="submit"
                disabled={status === "loading" || !email}
                className="bg-stone-900 hover:bg-stone-800 text-white px-6 min-h-[48px] rounded-xl font-semibold flex items-center gap-2 disabled:opacity-60"
              >
                {status === "loading" ? (
                  <span>{t("common.loading")}</span>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {t("news.cta")}
                  </>
                )}
              </Button>
            </form>
          )}

          {status === "error" && (
            <p id="newsletter-error" className="flex items-center justify-center gap-1.5 mt-3 text-amber-100 text-sm" role="alert">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {t("news.error")}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
