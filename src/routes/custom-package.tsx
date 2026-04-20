import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";
import { supabase } from "@/integrations/supabase/client";
import customHero from "@/assets/route-hero-custom.jpg";

export const Route = createFileRoute("/custom-package")({
  component: CustomPackagePage,
  head: () => ({
    meta: [{ title: "Custom Safari Package — LegadoSafaris" }],
  }),
});

const interests = [
  "Wildlife Photography", "Big Five Safari", "Bird Watching",
  "Cultural Immersion", "Beach & Relaxation", "Mountain Trekking",
  "Honeymoon / Romance", "Family Safari", "Conservation Volunteering",
];

const durations = ["3-5 days", "6-8 days", "9-12 days", "13+ days"];
const groupSizes = ["Solo", "2 people", "3-5 people", "6-10 people", "10+ people"];
const budgets = ["$1,000 – $2,500", "$2,500 – $5,000", "$5,000 – $10,000", "$10,000+"];

const durationToDays = (d: string): number | null => {
  if (d.startsWith("3")) return 4;
  if (d.startsWith("6")) return 7;
  if (d.startsWith("9")) return 10;
  if (d.startsWith("13")) return 14;
  return null;
};

const groupToCount = (g: string): number | null => {
  if (g === "Solo") return 1;
  const m = g.match(/\d+/);
  return m ? parseInt(m[0], 10) : null;
};

function CustomPackagePage() {
  const { t } = useLocale();
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    interests: [] as string[],
    duration: "", groupSize: "", budget: "",
    startDate: "", notes: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const toggleInterest = (interest: string) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      // Get current session (guests allowed — user_id will be null-equivalent)
      const { data: { user } } = await supabase.auth.getUser();
      const userId = user?.id ?? "00000000-0000-0000-0000-000000000000";

      const { error } = await supabase.from("custom_package_requests").insert([{
        user_id: userId,
        full_name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        activities: form.interests.length ? form.interests : null,
        duration_days: durationToDays(form.duration),
        number_of_guests: groupToCount(form.groupSize),
        budget_range: form.budget || null,
        travel_date: form.startDate || null,
        special_requests: form.notes.trim() || null,
        status: "pending",
      }]);

      if (error) {
        // Guests don't have auth.uid() — RLS will block. Fall back to contact_messages.
        const { error: msgErr } = await supabase.from("contact_messages").insert([{
          full_name: form.name.trim(),
          email: form.email.trim(),
          subject: "Custom package request",
          message: `Phone: ${form.phone || "—"}\nInterests: ${form.interests.join(", ") || "—"}\nDuration: ${form.duration || "—"}\nGroup: ${form.groupSize || "—"}\nBudget: ${form.budget || "—"}\nStart date: ${form.startDate || "—"}\n\nNotes: ${form.notes || "—"}`,
        }]);
        if (msgErr) throw msgErr;
      }

      setStatus("success");
    } catch (err: any) {
      setErrorMsg(err.message || "Submission failed");
      setStatus("error");
    }
  };

  return (
    <main className="pb-20">
      {/* Cinematic hero */}
      <section className="relative cinema-section pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55 animate-slow-zoom"
          style={{ backgroundImage: `url(${customHero})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <RevealOnScroll>
            <p className="text-cinema-gold uppercase tracking-[0.4em] text-xs sm:text-sm font-semibold mb-4">
              {t("custom.label")}
            </p>
            <h1 className="text-editorial text-5xl sm:text-6xl md:text-7xl font-bold text-white italic mb-5" style={{ textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}>
              {t("custom.title")}
            </h1>
            <p className="text-white/85 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}>
              Tell us your dream — we'll craft an unforgettable Tanzania experience just for you.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 mt-12">
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
            role="status"
          >
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">{t("booking.requestSent")}</h2>
            <p className="text-muted-foreground">We'll review your preferences and send a personalised itinerary within 24 hours.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            {/* Personal info */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">
                {t("contact.label")}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cp-name" className="block text-sm font-medium text-foreground mb-1.5">
                    {t("contact.name")} *
                  </label>
                  <input id="cp-name" name="name" type="text" required value={form.name} onChange={handleChange}
                    placeholder={t("contact.name")}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 min-h-[48px]" />
                </div>
                <div>
                  <label htmlFor="cp-email" className="block text-sm font-medium text-foreground mb-1.5">
                    {t("contact.email")} *
                  </label>
                  <input id="cp-email" name="email" type="email" required value={form.email} onChange={handleChange}
                    placeholder={t("contact.email")}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 min-h-[48px]" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cp-phone" className="block text-sm font-medium text-foreground mb-1.5">
                    {t("contact.phone")}
                  </label>
                  <input id="cp-phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                    placeholder={t("contact.phone")}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 min-h-[48px]" />
                </div>
              </div>
            </section>

            {/* Interests */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">
                {t("custom.interests")}
              </h2>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t("custom.interests")}>
                {interests.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    aria-pressed={form.interests.includes(interest)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[40px] ${
                      form.interests.includes(interest)
                        ? "bg-amber-600 text-white border-transparent"
                        : "bg-background border border-border text-foreground hover:border-amber-400"
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </section>

            {/* Trip details */}
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">
                {t("booking.summary")}
              </h2>
              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">{t("custom.duration")}</p>
                  <div className="space-y-1.5">
                    {durations.map((d) => (
                      <label key={d} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="duration" value={d}
                          checked={form.duration === d}
                          onChange={() => setForm((p) => ({ ...p, duration: d }))}
                          className="accent-amber-600" />
                        <span className="text-sm text-foreground">{d}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">{t("custom.groupSize")}</p>
                  <div className="space-y-1.5">
                    {groupSizes.map((g) => (
                      <label key={g} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="groupSize" value={g}
                          checked={form.groupSize === g}
                          onChange={() => setForm((p) => ({ ...p, groupSize: g }))}
                          className="accent-amber-600" />
                        <span className="text-sm text-foreground">{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">{t("custom.budget")}</p>
                  <div className="space-y-1.5">
                    {budgets.map((b) => (
                      <label key={b} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="budget" value={b}
                          checked={form.budget === b}
                          onChange={() => setForm((p) => ({ ...p, budget: b }))}
                          className="accent-amber-600" />
                        <span className="text-sm text-foreground">{b}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cp-date" className="block text-sm font-medium text-foreground mb-1.5">
                    {t("booking.selectDate")}
                  </label>
                  <input id="cp-date" name="startDate" type="date" value={form.startDate} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 min-h-[48px]" />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="cp-notes" className="block text-sm font-medium text-foreground mb-1.5">
                  {t("contact.message")}
                </label>
                <textarea id="cp-notes" name="notes" value={form.notes} onChange={handleChange} rows={4}
                  placeholder="Any special requests, dietary needs, accessibility requirements..."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-amber-400 resize-none" />
              </div>
            </section>

            {status === "error" && (
              <p className="flex items-center gap-2 text-destructive text-sm" role="alert">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                {errorMsg || "Submission failed. Please try again."}
              </p>
            )}

            <Button type="submit" disabled={status === "loading"}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white min-h-[52px] rounded-xl font-semibold text-base flex items-center justify-center gap-2">
              {status === "loading" ? t("common.loading") : (
                <><Send className="h-5 w-5" aria-hidden="true" />{t("custom.submit")}</>
              )}
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
