import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, Users, ArrowLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

  const validateForm = () => {
    if (!form.fullName.trim()) { setFormError("Full name is required"); return false; }
    if (!form.email.trim()) { setFormError("Email is required"); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setFormError("Please enter a valid email"); return false; }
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
      const userId = user?.id;
      if (!userId) { setFormError("Please sign in to book."); setLoading(false); return; }
      const { error } = await supabase.from("bookings").insert([{
        user_id: userId,
        package_id: null,
        full_name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        travel_date: form.travelDate,
        number_of_guests: form.guests,
        special_requests: form.specialRequests.trim(),
        total_price: totalPrice,
        status: "pending",
      }]);
      if (error) { setFormError(`Booking failed: ${error.message}`); toast.error("Booking failed."); return; }
      toast.success("Booking submitted! We'll confirm within 24 hours.");
      setTimeout(() => navigate({ to: "/" }), 2000);
    } catch {
      setFormError("An unexpected error occurred."); toast.error("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (!pkg) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-20">
        <h2 className="text-2xl font-bold mb-4">Package not found</h2>
        <Button asChild className="bg-safari-gradient text-primary-foreground"><Link to="/packages">View All Packages</Link></Button>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Button variant="ghost" onClick={() => navigate({ to: "/packages" })} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        <h1 className="text-3xl font-bold font-[var(--font-display)] mb-2">Book Your Adventure</h1>
        <p className="text-muted-foreground mb-6">{pkg.name} · {pkg.days} days · ${pkg.price}/person</p>

        {formError && (
          <div className="bg-destructive/10 text-destructive p-3 rounded-lg mb-4 flex items-center gap-2 text-sm">
            <AlertCircle className="h-4 w-4" /> {formError}
          </div>
        )}

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><Label>Full Name *</Label><Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required disabled={loading} /></div>
              <div><Label>Email *</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required disabled={loading} /></div>
              <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} disabled={loading} /></div>
              <div><Label>Travel Date *</Label><Input type="date" value={form.travelDate} onChange={(e) => setForm({ ...form, travelDate: e.target.value })} required min={new Date().toISOString().split("T")[0]} disabled={loading} /></div>
              <div><Label>Number of Guests</Label><Input type="number" min={1} max={20} value={form.guests} onChange={(e) => setForm({ ...form, guests: parseInt(e.target.value) || 1 })} required disabled={loading} /></div>
              <div><Label>Special Requests</Label><Textarea value={form.specialRequests} onChange={(e) => setForm({ ...form, specialRequests: e.target.value })} disabled={loading} /></div>
              <div className="bg-accent p-4 rounded-lg text-center">
                <p className="text-lg font-bold">Total: ${totalPrice}</p>
                <p className="text-sm text-muted-foreground">{form.guests} guest(s) × ${pkg.price}</p>
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-safari-gradient text-primary-foreground">{loading ? "Submitting..." : "Confirm Booking"}</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
