import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [{ title: "Contact — LegadoSafaris" }],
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
      // Replace with your actual contact form handler
      await new Promise((r) => setTimeout(r, 1000));
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const contactInfo = [
    { Icon: MapPin, labelKey: "contact.address", value: "Arusha, Tanzania" },
    { Icon: Phone, labelKey: "contact.phone.label", value: "+255 123 456 789", href: "tel:+255123456789" },
    { Icon: Mail, labelKey: "Email", value: "info@legadosafaris.com", href: "mailto:info@legadosafaris.com" },
    { Icon: Clock, labelKey: "contact.hours", value: "Mon–Sat: 8:00 – 18:00 EAT" },
  ];

  return (
    <main className="pt-16 pb-20">
      {/* Page header */}
      <section className="py-16 bg-stone-900 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=1600&q=80&fit=crop)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber-400 font-semibold text-sm uppercase tracking-widest mb-3"
          >
            {t("contact.label")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold"
          >
            {t("contact.title")}
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 grid md:grid-cols-2 gap-12">
        {/* Contact info */}
        <div>
          <h2 className="text-xl font-bold text-foreground mb-6">{t("contact.label")}</h2>
          <ul className="space-y-6">
            {contactInfo.map(({ Icon, labelKey, value, href }) => (
              <li key={labelKey} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/30 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-amber-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-0.5">{t(labelKey) || labelKey}</p>
                  {href ? (
                    <a href={href} className="text-muted-foreground hover:text-amber-600 transition-colors text-sm">
                      {value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Map placeholder */}
          <div className="mt-8 rounded-2xl overflow-hidden shadow-md border border-border">
            <img
              src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&h=300&fit=crop&q=80"
              alt="Arusha, Tanzania"
              className="w-full h-48 object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Contact form */}
        <div>
          <h2 className="text-xl font-bold text-foreground mb-6">{t("contact.title")}</h2>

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
              {/* Name */}
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">
                  {t("contact.name")} *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t("contact.name")}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 min-h-[48px]"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
                  {t("contact.email")} *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t("contact.email")}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 min-h-[48px]"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground mb-1.5">
                  {t("contact.phone")}
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={t("contact.phone")}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 min-h-[48px]"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
                  {t("contact.message")} *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t("contact.message")}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 resize-none"
                />
              </div>

              {status === "error" && (
                <p className="flex items-center gap-2 text-red-500 text-sm" role="alert">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  {t("news.error")}
                </p>
              )}

              <Button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white min-h-[48px] rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                {status === "loading" ? (
                  t("common.loading")
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {t("contact.send")}
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
