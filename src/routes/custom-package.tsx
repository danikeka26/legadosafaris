import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const destinations = [
  "Serengeti National Park", "Ngorongoro Crater", "Mount Kilimanjaro",
  "Zanzibar", "Tarangire National Park", "Lake Manyara",
  "Ruaha National Park", "Selous Game Reserve",
];

const activitiesList = [
  "Game Drives", "Walking Safari", "Hot Air Balloon", "Hiking/Trekking",
  "Snorkeling", "Diving", "Cultural Visit", "Bird Watching",
  "Photography Safari", "Night Safari", "Fishing", "Spice Tour",
];

export const Route = createFileRoute("/custom-package")({
  component: CustomPackagePage,
  head: () => ({
    meta: [
      { title: "Build Custom Trip — LegadoSafaris" },
      { name: "description", content: "Design your dream Tanzania safari with our custom trip builder." },
    ],
  }),
});

function CustomPackagePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "",
    selectedDestinations: [] as string[],
    travelDate: "", durationDays: 5, guests: 2,
    budgetRange: "", accommodationType: "",
    selectedActivities: [] as string[],
    specialRequests: "",
  });

  const toggleItem = (arr: string[], item: string) =>
    arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

  const validateForm = () => {
    if (!form.fullName.trim()) { setFormError("Full name is required"); return false; }
    if (!form.email.trim()) { setFormError("Email is required"); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setFormError("Please enter a valid email"); return false; }
    if (!form.travelDate) { setFormError("Travel date is required"); return false; }
    if (form.selectedDestinations.length === 0) { setFormError("Please select at least one destination"); return false; }
    setFormError(""); return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error("Please sign in first"); navigate({ to: "/auth" }); return; }
    if (!validateForm()) return;
    setLoading(true);
    setFormError("");
    try {
      const { error } = await supabase.from("custom_package_requests").insert([{
        user_id: user.id,
        full_name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        travel_date: form.travelDate || null,
        duration_days: form.durationDays,
        number_of_guests: form.guests,
        budget_range: form.budgetRange,
        accommodation_type: form.accommodationType,
        destination_ids: form.selectedDestinations,
        activities: form.selectedActivities,
        special_requests: form.specialRequests.trim(),
        status: "pending",
      }]);
      if (error) { setFormError(`Failed to submit: ${error.message}`); toast.error("Failed to submit."); return; }
      toast.success("Custom trip request submitted! We'll get back to you within 24 hours.");
      setTimeout(() => navigate({ to: "/" }), 2000);
    } catch {
      setFormError("An unexpected error occurred."); toast.error("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold font-[var(--font-display)] mb-4">Build Your Dream Trip</h1>
          <p className="text-muted-foreground">Tell us your preferences and we'll craft a custom Tanzania adventure just for you.</p>
        </div>

        {formError && (
          <div className="bg-destructive/10 text-destructive p-3 rounded-lg mb-4 flex items-center gap-2 text-sm">
            <AlertCircle className="h-4 w-4" /> {formError}
          </div>
        )}

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><Label>Full Name *</Label><Input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required disabled={loading} /></div>
                <div><Label>Email *</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required disabled={loading} /></div>
                <div><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} disabled={loading} /></div>
                <div><Label>Preferred Travel Date *</Label><Input type="date" value={form.travelDate} onChange={(e) => setForm({ ...form, travelDate: e.target.value })} min={new Date().toISOString().split('T')[0]} required disabled={loading} /></div>
                <div><Label>Duration (days)</Label><Input type="number" min={1} max={30} value={form.durationDays} onChange={(e) => setForm({ ...form, durationDays: parseInt(e.target.value) || 5 })} disabled={loading} /></div>
                <div><Label>Number of Guests</Label><Input type="number" min={1} max={20} value={form.guests} onChange={(e) => setForm({ ...form, guests: parseInt(e.target.value) || 1 })} disabled={loading} /></div>
              </div>

              <div><Label>Budget Range (per person)</Label>
                <Select value={form.budgetRange} onValueChange={(v) => setForm({ ...form, budgetRange: v })} disabled={loading}>
                  <SelectTrigger><SelectValue placeholder="Select budget range" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="$500 - $1,500">$500 - $1,500</SelectItem>
                    <SelectItem value="$1,500 - $3,000">$1,500 - $3,000</SelectItem>
                    <SelectItem value="$3,000 - $6,000">$3,000 - $6,000</SelectItem>
                    <SelectItem value="$6,000+">$6,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div><Label>Accommodation Preference</Label>
                <Select value={form.accommodationType} onValueChange={(v) => setForm({ ...form, accommodationType: v })} disabled={loading}>
                  <SelectTrigger><SelectValue placeholder="Select accommodation" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Camping / Tented Camps">Camping / Tented Camps</SelectItem>
                    <SelectItem value="Safari Lodges">Safari Lodges</SelectItem>
                    <SelectItem value="Luxury Lodges">Luxury Lodges</SelectItem>
                    <SelectItem value="Mix of Everything">Mix of Everything</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Destinations (select all that interest you) *</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                  {destinations.map((d) => (
                    <label key={d} className="flex items-center gap-2 text-sm cursor-pointer">
                      <Checkbox checked={form.selectedDestinations.includes(d)} onCheckedChange={() => setForm({ ...form, selectedDestinations: toggleItem(form.selectedDestinations, d) })} disabled={loading} />
                      {d}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <Label>Activities</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                  {activitiesList.map((a) => (
                    <label key={a} className="flex items-center gap-2 text-sm cursor-pointer">
                      <Checkbox checked={form.selectedActivities.includes(a)} onCheckedChange={() => setForm({ ...form, selectedActivities: toggleItem(form.selectedActivities, a) })} disabled={loading} />
                      {a}
                    </label>
                  ))}
                </div>
              </div>

              <div><Label>Special Requests</Label><Textarea value={form.specialRequests} onChange={(e) => setForm({ ...form, specialRequests: e.target.value })} disabled={loading} /></div>

              <Button type="submit" disabled={loading} className="w-full bg-safari-gradient text-primary-foreground">{loading ? "Submitting..." : "Submit Custom Trip Request"}</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
