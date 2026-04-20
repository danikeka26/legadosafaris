import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, Users, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";

const statusColor: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  cancelled: "bg-red-100 text-red-900 border-red-300",
  completed: "bg-blue-100 text-blue-900 border-blue-300",
};

export const Route = createFileRoute("/my-bookings")({
  component: MyBookingsPage,
  head: () => ({
    meta: [
      { title: "My Bookings — LegadoSafaris" },
      { name: "description", content: "View and manage your safari bookings." },
    ],
  }),
});

function MyBookingsPage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    supabase.from("bookings").select("*").eq("user_id", user.id).order("created_at", { ascending: false })
      .then(({ data }) => { setBookings(data || []); setLoading(false); });
  }, [user]);

  if (!authLoading && !user) {
    return (
      <main className="min-h-screen relative flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative text-center max-w-md">
          <p className="text-cinema-gold uppercase tracking-[0.3em] text-xs font-semibold mb-3">My account</p>
          <h2 className="text-editorial text-3xl md:text-4xl font-bold text-white italic mb-4">Sign in to view bookings</h2>
          <p className="text-white/70 mb-6">Booked as a guest? Check your email for confirmation — we'll respond within 24 hours.</p>
          <Button onClick={() => navigate({ to: "/auth" })} className="bg-safari-gradient text-white min-h-[48px] px-8 shadow-glow-gold">
            Sign In
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20">
      <section className="relative cinema-section pt-16 pb-12 md:pt-20 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <RevealOnScroll>
            <p className="text-cinema-gold uppercase tracking-[0.3em] text-xs font-semibold mb-3">Your safari journey</p>
            <h1 className="text-editorial text-4xl md:text-5xl font-bold text-white italic">My Bookings</h1>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          {loading ? (
            <p className="text-center text-muted-foreground py-12">Loading...</p>
          ) : bookings.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-6 text-lg">You haven't made any bookings yet.</p>
              <Button asChild className="bg-safari-gradient text-white min-h-[48px] px-8 shadow-glow-gold">
                <Link to="/packages">Browse Packages <ArrowRight className="h-4 w-4 ml-2" /></Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bookings.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="rounded-2xl shadow-md hover:shadow-xl transition-shadow border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg text-foreground">{b.full_name}</h3>
                        <Badge className={`${statusColor[b.status] || "bg-muted"} border`}>{b.status}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-cinema-gold" /> {new Date(b.travel_date).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-cinema-gold" /> {b.number_of_guests} guest(s)</span>
                      </div>
                      {b.total_price && <p className="font-bold text-2xl text-editorial italic">${Number(b.total_price).toLocaleString()}</p>}
                      {b.special_requests && <p className="text-sm text-muted-foreground mt-3 italic border-l-2 border-cinema-gold pl-3">"{b.special_requests}"</p>}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
