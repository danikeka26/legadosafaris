import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, AlertCircle, CheckCircle, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const packageData: Record<string, { name: string; price: number; days: number }> = {
  "1": { name: "Serengeti Migration Safari", price: 2500, days: 5 },
  "2": { name: "Kilimanjaro Summit Trek", price: 3200, days: 7 },
  "3": { name: "Zanzibar Beach & Culture", price: 1800, days: 4 },
  "4": { name: "Northern Circuit Safari", price: 3500, days: 6 },
  "5": { name: "Tarangire & Manyara Explorer", price: 1500, days: 3 },
  "6": { name: "Ultimate Tanzania Experience", price: 6500, days: 14 },
};

export const Route = createFileRoute("/booking/$packageId")({
  component: BookingPage,
  head: ({ params }) => ({
    meta: [
      { title: `Book ${packageData[params.packageId]?.name || "Package"} — LegadoSafaris` },
      { name: "description", content: "Book your Tanzania safari adventure today." },
    ],
  }),
});

function BookingPage() {
  const { packageId } = Route.useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const pkg = packageData[packageId];

  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", travelDate: "", guests: 1, specialRequests: "",
  });
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    if (!form.fullName.trim()) { setFormError("Full name is required"); return false; }
    if (!form.email.trim()) { setFormError("Email is required"); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setFormError("Please enter a valid email"); return false; }
    if (!form.phone.trim()) { setFormError("Phone is required so we can confirm your booking"); return false; }
    if (!form.travelDate) { setFormError("Travel date is required"); return false; }
    setFormError(""); return true;
  };

  const totalPrice = pkg ? pkg.price * form.guests : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    setFormError("");
    try {
      // Logged-in path → bookings table (RLS allows when auth.uid() = user_id)
      if (user?.id) {
        const { error } = await supabase.from("bookings").insert([{
          user_id: user.id,
          package_id: null,
          full_name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          travel_date: form.travelDate,
          number_of_guests: form.guests,
          special_requests: form.specialRequests.trim() || null,
          total_price: totalPrice,
          status: "pending",
        }]);
        if (error) throw error;
      } else {
        // Guest path → contact_messages (no auth required, RLS allows public insert)
        const message = [
          `📦 Package: ${pkg.name} (${pkg.days} days)`,
          `📅 Travel date: ${form.travelDate}`,
          `👥 Guests: ${form.guests}`,
          `💰 Estimated total: $${totalPrice}`,
          `📞 Phone: ${form.phone.trim()}`,
          ``,
          `Special requests:`,
          form.specialRequests.trim() || "—",
        ].join("\n");

        const { error } = await supabase.from("contact_messages").insert([{
          full_name: form.fullName.trim(),
          email: form.email.trim(),
          subject: `Guest booking request — ${pkg.name}`,
          message,
        }]);
        if (error) throw error;
      }

      setSuccess(true);
      toast.success("Booking submitted! We'll confirm within 24 hours.");
      setTimeout(() => navigate({ to: "/" }), 2500);
    } catch (err: any) {
      setFormError(`Booking failed: ${err.message || "unknown error"}`);
      toast.error("Booking failed.");
    } finally {
      setLoading(false);
    }
  };

  if (!pkg) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-20">
        <h2 className="text-2xl font-bold mb-4">Package not found</h2>
        <Button asChild className="bg-safari-gradient text-primary-foreground">
          <Link to="/packages">View All Packages</Link>
        </Button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-20 px-4 text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
        <h2 className="text-3xl font-bold mb-2 text-editorial italic">Thank you!</h2>
        <p className="text-muted-foreground max-w-md">
          Your booking request for <strong>{pkg.name}</strong> has been received.
          We'll confirm by email within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <main className="pt-20">
      {/* Cinematic dark hero */}
      <section className="relative cinema-section pt-16 pb-12 md:pt-20 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: "/packages" })}
            className="mb-4 text-white/80 hover:text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to packages
          </Button>
          <p className="text-cinema-gold uppercase tracking-[0.3em] text-xs font-semibold mb-3">
            Reserve your adventure
          </p>
          <h1 className="text-editorial text-3xl md:text-5xl font-bold text-white italic mb-2">
            {pkg.name}
          </h1>
          <p className="text-white/70 text-sm md:text-base">
            {pkg.days} days · From ${pkg.price}/person
          </p>
        </div>
      </section>

      {/* Form on light background */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          {!user && (
            <div className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-50 dark:bg-amber-950/20 p-4 flex items-start gap-3">
              <UserIcon className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-foreground mb-1">Booking as guest</p>
                <p className="text-muted-foreground">
                  No account needed — just your contact details. Want to track bookings later?{" "}
                  <Link to="/auth" className="text-primary font-medium underline">Sign in</Link>.
                </p>
              </div>
            </div>
          )}

          {formError && (
            <div className="bg-destructive/10 text-destructive p-3 rounded-lg mb-4 flex items-center gap-2 text-sm">
              <AlertCircle className="h-4 w-4" /> {formError}
            </div>
          )}

          <Card className="rounded-3xl shadow-xl border-border">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="b-name">Full Name *</Label>
                  <Input id="b-name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required disabled={loading} className="mt-1.5" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="b-email">Email *</Label>
                    <Input id="b-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required disabled={loading} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="b-phone">Phone *</Label>
                    <Input id="b-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required disabled={loading} className="mt-1.5" placeholder="+255 ..." />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="b-date">Travel Date *</Label>
                    <Input id="b-date" type="date" value={form.travelDate} onChange={(e) => setForm({ ...form, travelDate: e.target.value })} required min={new Date().toISOString().split("T")[0]} disabled={loading} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="b-guests">Guests</Label>
                    <Input id="b-guests" type="number" min={1} max={20} value={form.guests} onChange={(e) => setForm({ ...form, guests: parseInt(e.target.value) || 1 })} required disabled={loading} className="mt-1.5" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="b-notes">Special Requests</Label>
                  <Textarea id="b-notes" value={form.specialRequests} onChange={(e) => setForm({ ...form, specialRequests: e.target.value })} disabled={loading} className="mt-1.5" rows={3} />
                </div>
                <div className="bg-cinema-bg text-white p-5 rounded-2xl text-center">
                  <p className="text-cinema-gold text-xs uppercase tracking-widest mb-1">Estimated total</p>
                  <p className="text-3xl font-bold text-editorial">${totalPrice.toLocaleString()}</p>
                  <p className="text-xs text-white/60 mt-1">{form.guests} guest(s) × ${pkg.price}</p>
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-safari-gradient text-white min-h-[52px] rounded-xl font-semibold text-base shadow-glow-gold"
                >
                  {loading ? "Submitting..." : "Confirm Booking"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
