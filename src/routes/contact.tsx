import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us — LegadoSafaris" },
      { name: "description", content: "Get in touch with LegadoSafaris for questions about safari tours and travel in Tanzania." },
      { property: "og:title", content: "Contact Us — LegadoSafaris" },
      { property: "og:description", content: "Get in touch with LegadoSafaris." },
    ],
  }),
});

function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const validateForm = () => {
    if (!form.name.trim()) { setFormError("Name is required"); return false; }
    if (!form.email.trim()) { setFormError("Email is required"); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setFormError("Please enter a valid email"); return false; }
    if (!form.subject.trim()) { setFormError("Subject is required"); return false; }
    if (!form.message.trim()) { setFormError("Message is required"); return false; }
    setFormError(""); return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    setFormError("");
    try {
      const { error } = await supabase.from("contact_messages").insert([{
        full_name: form.name.trim(), email: form.email.trim(), subject: form.subject.trim(), message: form.message.trim(),
      }]);
      if (error) { setFormError(`Failed to send message: ${error.message}`); toast.error("Failed to send message."); return; }
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setFormError("An unexpected error occurred."); toast.error("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="text-primary font-medium uppercase tracking-wide mb-2">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-display)] mb-4">Contact Us</h1>
          <p className="text-muted-foreground">Have questions about our tours? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-2">
            {formError && (
              <div className="bg-destructive/10 text-destructive p-3 rounded-lg mb-4 flex items-center gap-2 text-sm">
                <AlertCircle className="h-4 w-4" /> {formError}
              </div>
            )}
            <Card>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div><Label>Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required disabled={loading} /></div>
                  <div><Label>Email *</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required disabled={loading} /></div>
                  <div><Label>Subject *</Label><Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required disabled={loading} /></div>
                  <div><Label>Message *</Label><Textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required disabled={loading} /></div>
                  <Button type="submit" disabled={loading} className="w-full bg-safari-gradient text-primary-foreground">{loading ? "Sending..." : "Send Message"}</Button>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-4">
            <Card><CardContent className="p-4 flex items-center gap-3"><Mail className="h-5 w-5 text-primary" /><div><p className="font-semibold text-sm">Email</p><p className="text-sm text-muted-foreground">info@legadosafaris.com</p></div></CardContent></Card>
            <Card><CardContent className="p-4 flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /><div><p className="font-semibold text-sm">Phone</p><p className="text-sm text-muted-foreground">+255 123 456 789</p></div></CardContent></Card>
            <Card><CardContent className="p-4 flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /><div><p className="font-semibold text-sm">Office</p><p className="text-sm text-muted-foreground">Arusha, Tanzania</p></div></CardContent></Card>
            <Card><CardContent className="p-4 flex items-center gap-3"><Clock className="h-5 w-5 text-primary" /><div><p className="font-semibold text-sm">Hours</p><p className="text-sm text-muted-foreground">Mon-Sat 8AM-6PM EAT</p></div></CardContent></Card>
          </div>
        </div>
      </div>
    </div>
  );
}
