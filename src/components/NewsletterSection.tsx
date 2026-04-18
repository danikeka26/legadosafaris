import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";
import AmbientParticles from "@/components/cinema/AmbientParticles";

const NewsletterSection = () => {
  const { t } = useLocale();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 900));
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      className="relative cinema-section py-28 md:py-40 overflow-hidden"
      aria-labelledby="newsletter-heading"
    >
      {/* Sunset gradient background */}
      <div className="absolute inset-0 bg-cinema-sunset opacity-90" aria-hidden="true" />
      {/* Dark vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.5) 100%)",
        }}
        aria-hidden="true"
      />
      <AmbientParticles count={28} />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <RevealOnScroll>
          <div className="inline-flex items-center gap-2 glass-panel-strong rounded-full px-4 py-1.5 text-cinema-gold text-xs uppercase tracking-[0.3em] font-semibold mb-6">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Begin your journey
          </div>

          <h2
            id="newsletter-heading"
            className="text-editorial text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-5 italic"
          >
            Your Safari Starts Here
          </h2>
          <p className="text-white/85 text-base sm:text-lg mb-12 max-w-xl mx-auto font-light leading-relaxed">
            {t("news.desc")}
          </p>

          {status === "success" ? (
            <div
              className="flex items-center justify-center gap-2 text-white text-lg font-medium glass-panel-strong rounded-full px-8 py-4 max-w-md mx-auto"
              role="status"
            >
              <CheckCircle className="h-6 w-6 text-cinema-gold" aria-hidden="true" />
              <span>{t("news.success")}</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto glass-panel-strong rounded-2xl p-2"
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
                className="flex-1 px-5 py-3 rounded-xl text-sm bg-transparent text-white placeholder:text-white/50 border-0 outline-none focus:ring-2 focus:ring-cinema-gold/50 disabled:opacity-60 min-h-[52px]"
                aria-describedby={status === "error" ? "newsletter-error" : undefined}
              />
              <Button
                type="submit"
                disabled={status === "loading" || !email}
                className="bg-safari-gradient text-white px-8 min-h-[52px] rounded-xl font-semibold flex items-center gap-2 disabled:opacity-60 shadow-glow-gold glow-hover whitespace-nowrap"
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
            <p
              id="newsletter-error"
              className="flex items-center justify-center gap-1.5 mt-4 text-white text-sm"
              role="alert"
            >
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              {t("news.error")}
            </p>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default NewsletterSection;
