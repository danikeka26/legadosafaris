import { useState, useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Users, Trash2, ArrowLeft, BookOpen, Mail, Star, RefreshCw, Loader, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const STATUS_COLORS: Record<string, string> = {
  confirmed: "bg-green-100 text-green-800",
  pending: "bg-yellow-100 text-yellow-800",
  cancelled: "bg-red-100 text-red-800",
  new: "bg-blue-100 text-blue-800",
  read: "bg-gray-100 text-gray-700",
};

type Tab = "bookings" | "reviews" | "messages";

export const Route = createFileRoute("/admin")({
  component: AdminDashboard,
  head: () => ({
    meta: [{ title: "Admin Dashboard — LegadoSafaris" }],
  }),
});

function AdminDashboard() {
  const navigate = useNavigate();
  const { user, isAdmin, logout, loading: authLoading } = useAuth();

  const [bookings, setBookings] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("bookings");
  const [adminChecked, setAdminChecked] = useState(false);

  // Wait for auth + admin role to fully resolve before redirecting
  useEffect(() => {
    if (authLoading) return;
    // Give the isAdmin check a moment to resolve after auth loads
    const timer = setTimeout(() => {
      setAdminChecked(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [authLoading]);

  useEffect(() => {
    if (!adminChecked) return;
    if (!user) { navigate({ to: "/auth" }); return; }
    if (!isAdmin) { navigate({ to: "/" }); return; }
    fetchData();
  }, [adminChecked, isAdmin, user]);

  // Also fetch when isAdmin becomes true (even before timer)
  useEffect(() => {
    if (isAdmin && user && !adminChecked) {
      setAdminChecked(true);
    }
  }, [isAdmin, user]);

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const [
        { data: bookingsData, error: bErr },
        { data: reviewsData, error: rErr },
        { data: messagesData, error: mErr },
      ] = await Promise.all([
        supabase.from("bookings").select("*").order("created_at", { ascending: false }),
        supabase.from("reviews").select("*").order("created_at", { ascending: false }),
        supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
      ]);
      if (bErr) throw bErr;
      if (rErr) throw rErr;
      if (mErr) throw mErr;
      setBookings(bookingsData || []);
      setReviews(reviewsData || []);
      setMessages(messagesData || []);
    } catch (err: any) {
      setError(`Failed to load data: ${err.message}`);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!confirm("Delete this booking?")) return;
    const { error } = await supabase.from("bookings").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    setBookings((prev) => prev.filter((b) => b.id !== id));
    toast.success("Booking deleted");
  };

  const handleUpdateBookingStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status } : b));
    toast.success("Status updated");
  };

  const handleApproveReview = async (id: string, approve: boolean) => {
    const { error } = await supabase.from("reviews").update({ is_approved: approve }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    setReviews((prev) => prev.map((r) => r.id === id ? { ...r, is_approved: approve } : r));
    toast.success(approve ? "Review approved" : "Review hidden");
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm("Delete this review?")) return;
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    setReviews((prev) => prev.filter((r) => r.id !== id));
    toast.success("Review deleted");
  };

  const handleMarkMessageRead = async (id: string) => {
    const { error } = await supabase.from("contact_messages").update({ status: "read" }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    setMessages((prev) => prev.map((m) => m.id === id ? { ...m, status: "read" } : m));
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    setMessages((prev) => prev.filter((m) => m.id !== id));
    toast.success("Message deleted");
  };

  // Show loading while auth or admin check is resolving
  if (authLoading || !adminChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-primary mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return (
    <div className="flex flex-col items-center justify-center min-h-screen pt-20">
      <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
      <p className="text-muted-foreground mb-4">You don't have permission to access this page.</p>
      <Button onClick={() => navigate({ to: "/" })} className="bg-safari-gradient text-primary-foreground">Go Home</Button>
    </div>
  );

  const tabs: { key: Tab; label: string; count: number; icon: React.ReactNode }[] = [
    { key: "bookings", label: "Bookings", count: bookings.length, icon: <BookOpen className="h-4 w-4" /> },
    { key: "reviews", label: "Reviews", count: reviews.filter(r => !r.is_approved).length, icon: <Star className="h-4 w-4" /> },
    { key: "messages", label: "Messages", count: messages.filter(m => m.status === "new" || m.status === "unread").length, icon: <Mail className="h-4 w-4" /> },
  ];

  return (
    <main className="pt-20">
      <section className="relative cinema-section pt-10 pb-8 overflow-hidden">
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative container mx-auto px-4 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/" })} className="text-white/80 hover:text-white hover:bg-white/10">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <p className="text-cinema-gold uppercase tracking-[0.3em] text-[10px] font-semibold">Dashboard</p>
              <h1 className="text-editorial text-2xl md:text-3xl font-bold text-white italic">Admin</h1>
              <p className="text-xs text-white/60">Logged in as {user?.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={fetchData} className="border-white/20 text-white hover:bg-white/10"><RefreshCw className="h-4 w-4 mr-1" /> Refresh</Button>
            <Button variant="ghost" size="sm" onClick={async () => { await logout(); navigate({ to: "/" }); }} className="text-red-300 hover:text-red-200 hover:bg-white/10">Sign Out</Button>
          </div>
        </div>
      </section>

      <div className="bg-background pt-6">
      <div className="container mx-auto px-4 py-4">

        {error && (
          <div className="bg-destructive/10 text-destructive p-3 rounded-lg mb-4 flex items-center gap-2 text-sm">
            <AlertCircle className="h-4 w-4" /> {error}
            <Button variant="link" size="sm" onClick={fetchData}>Try again</Button>
          </div>
        )}

        <div className="border-b mb-6">
          <div className="flex gap-0">
            {tabs.map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${activeTab === tab.key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                {tab.icon} {tab.label}
                {tab.count > 0 && <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">{tab.count}</span>}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader className="h-8 w-8 animate-spin text-primary" /></div>
        ) : (
          <>
            {activeTab === "bookings" && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Bookings ({bookings.length})</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="border-b"><th className="text-left p-2">Guest</th><th className="text-left p-2">Email</th><th className="text-left p-2">Date</th><th className="text-left p-2">Guests</th><th className="text-left p-2">Status</th><th className="text-left p-2">Amount</th><th className="p-2"></th></tr></thead>
                    <tbody>
                      {bookings.map((b) => (
                        <tr key={b.id} className="border-b">
                          <td className="p-2">{b.full_name}</td>
                          <td className="p-2">{b.email}</td>
                          <td className="p-2">{new Date(b.travel_date).toLocaleDateString()}</td>
                          <td className="p-2">{b.number_of_guests}</td>
                          <td className="p-2">
                            <select value={b.status} onChange={(e) => handleUpdateBookingStatus(b.id, e.target.value)} className={`text-xs font-semibold px-2 py-1 rounded border-0 cursor-pointer ${STATUS_COLORS[b.status] || "bg-muted"}`}>
                              <option value="pending">pending</option>
                              <option value="confirmed">confirmed</option>
                              <option value="cancelled">cancelled</option>
                            </select>
                          </td>
                          <td className="p-2">${b.total_price}</td>
                          <td className="p-2"><button onClick={() => handleDeleteBooking(b.id)} className="text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {bookings.length === 0 && <p className="text-center py-8 text-muted-foreground">No bookings yet</p>}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Reviews ({reviews.length})</h2>
                <div className="space-y-4">
                  {reviews.map((r) => (
                    <Card key={r.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{r.reviewer_name || "Anonymous"}</p>
                            <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3 w-3 fill-safari-gold text-safari-gold" />)}</div>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded ${r.is_approved ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>{r.is_approved ? "approved" : "pending"}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{r.comment}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</p>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleApproveReview(r.id, !r.is_approved)} className={r.is_approved ? "text-yellow-700" : "text-green-700"}>
                              {r.is_approved ? "Hide" : "Approve"}
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDeleteReview(r.id)} className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {reviews.length === 0 && <p className="text-center py-8 text-muted-foreground">No reviews yet</p>}
                </div>
              </div>
            )}

            {activeTab === "messages" && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Contact Messages ({messages.length})</h2>
                <div className="space-y-4">
                  {messages.map((m) => (
                    <Card key={m.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div><span className="font-semibold">{m.full_name}</span> · <span className="text-sm text-muted-foreground">{m.email}</span></div>
                          <span className={`text-xs px-2 py-1 rounded ${STATUS_COLORS[m.status] || "bg-muted"}`}>{m.status}</span>
                        </div>
                        <p className="font-medium text-sm mb-1">{m.subject}</p>
                        <p className="text-sm text-muted-foreground mb-2">{m.message}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleDateString()}</p>
                          <div className="flex gap-2">
                            {(m.status === "new" || m.status === "unread") && (
                              <Button variant="ghost" size="sm" onClick={() => handleMarkMessageRead(m.id)}>Mark read</Button>
                            )}
                            <Button variant="ghost" size="sm" onClick={() => handleDeleteMessage(m.id)} className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {messages.length === 0 && <p className="text-center py-8 text-muted-foreground">No messages yet</p>}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      </div>
    </main>
  );
}
