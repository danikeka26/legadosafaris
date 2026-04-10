import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

const statusColor: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  completed: "bg-blue-100 text-blue-800",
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
    if (!user) return;
    supabase.from("bookings").select("*").eq("user_id", user.id).order("created_at", { ascending: false })
      .then(({ data }) => { setBookings(data || []); setLoading(false); });
  }, [user]);

  if (!authLoading && !user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-20">
        <h2 className="text-2xl font-bold mb-4">Sign in to view bookings</h2>
        <Button onClick={() => navigate({ to: "/auth" })} className="bg-safari-gradient text-primary-foreground">Sign In</Button>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold font-[var(--font-display)] mb-8">My Bookings</h1>
        {loading ? <p>Loading...</p> : bookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No bookings yet</p>
            <Button onClick={() => navigate({ to: "/packages" })} className="bg-safari-gradient text-primary-foreground">Browse Packages</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bookings.map((b) => (
              <motion.div key={b.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{b.full_name}</h3>
                      <Badge className={statusColor[b.status] || "bg-muted"}>{b.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {new Date(b.travel_date).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {b.number_of_guests} guest(s)</span>
                    </div>
                    {b.total_price && <p className="font-semibold text-primary">${b.total_price}</p>}
                    {b.special_requests && <p className="text-sm text-muted-foreground mt-2 italic">"{b.special_requests}"</p>}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
