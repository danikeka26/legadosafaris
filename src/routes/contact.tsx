import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";
import { supabase } from "@/integrations/supabase/client";
import contactHero from "@/assets/route-hero-contact.jpg";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — LegadoSafaris" },
      { name: "description", content: "Get in touch with LegadoSafaris to plan your bespoke Tanzania safari adventure." },
    ],
  }),
});

function ContactPage() {
  const { t } = useLocale();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const { error } = await supabase.from("contact_messages").insert([{
        full_name: form.name.trim(),
        email: form.email.trim(),
        subject: "Website contact form",
        message: `Phone: ${form.phone || "—"}\n\n${form.message.trim()}`,
      }]);
      if (error) throw error;
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const contactInfo = [
    { Icon: MapPin, label: "Address", value: "Arusha, Tanzania" },
    { Icon: Phone, label: "Phone", value: "+255 613 127 329", href: "tel:+255613127329" },
    { Icon: Mail, label: "Email", value: "info@legadosafaris.com", href: "mailto:info@legadosafaris.com" },
    { Icon: Clock, label: "Hours", value: "Mon–Sat: 8:00 – 18:00 EAT" },
  ];

  return (
    <main>
      {/* Cinematic hero */}
      <section className="relative cinema-section pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55 animate-slow-zoom"
          style={{ backgroundImage: `url(${contactHero})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <RevealOnScroll>
            <p className="text-cinema-gold uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4">
              {t("contact.label")}
            </p>
            <h1 className="text-editorial text-5xl sm:text-6xl md:text-7xl font-bold text-white italic mb-5">
              {t("contact.title")}
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto font-light leading-relaxed">
              We craft your safari with care. Tell us your dream — we'll handle the rest.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Content — light functional section */}
      <section className="py-20 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Info */}
          <RevealOnScroll>
            <p className="text-primary uppercase tracking-[0.3em] text-xs font-semibold mb-3">Reach us</p>
            <h2 className="text-editorial text-3xl md:text-4xl font-bold text-foreground mb-8 italic">Let's talk safari.</h2>
            <ul className="space-y-5">
              {contactInfo.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-safari-gradient flex items-center justify-center shrink-0 shadow-md">
                    <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-muted-foreground hover:text-primary transition-colors">{value}</a>
                    ) : (
                      <p className="text-muted-foreground">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-3xl overflow-hidden shadow-xl aspect-[16/10]">
              <img
                src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=900&q=85&fit=crop"
                alt="Arusha, Tanzania landscape"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </RevealOnScroll>

          {/* Form */}
          <RevealOnScroll delay={150}>
            <div className="bg-card rounded-3xl p-8 md:p-10 shadow-xl border border-border">
              <h2 className="text-editorial text-2xl md:text-3xl font-bold text-foreground mb-6 italic">Send us a message</h2>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-12 text-green-600"
                  role="status"
                >
                  <CheckCircle className="h-16 w-16 mb-4" />
                  <p className="text-lg font-semibold">{t("contact.success")}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">
                      {t("contact.name")} *
                    </label>
                    <input
                      id="contact-name" name="name" type="text" required
                      value={form.name} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-primary min-h-[48px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
                      {t("contact.email")} *
                    </label>
                    <input
                      id="contact-email" name="email" type="email" required
                      value={form.email} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-primary min-h-[48px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground mb-1.5">
                      {t("contact.phone")}
                    </label>
                    <input
                      id="contact-phone" name="phone" type="tel"
                      value={form.phone} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-primary min-h-[48px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
                      {t("contact.message")} *
                    </label>
                    <textarea
                      id="contact-message" name="message" required
                      value={form.message} onChange={handleChange} rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-primary resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="flex items-center gap-2 text-destructive text-sm" role="alert">
                      <AlertCircle className="h-4 w-4" aria-hidden="true" />
                      {t("news.error")}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-safari-gradient text-white min-h-[52px] rounded-xl font-semibold flex items-center justify-center gap-2 shadow-glow-gold"
                  >
                    {status === "loading" ? t("common.loading") : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        {t("contact.send")}
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  );
}
