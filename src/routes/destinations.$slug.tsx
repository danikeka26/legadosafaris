import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, DollarSign, Star, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import StickyBookCTA from "@/components/cinema/StickyBookCTA";
import kilimanjaroImg from "@/assets/destination-kilimanjaro.jpg";
import destinationsHero from "@/assets/route-hero-destinations.jpg";

const localImages: Record<string, string> = {
  serengeti: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&h=1000&fit=crop&q=85",
  ngorongoro: destinationsHero,
  kilimanjaro: kilimanjaroImg,
  zanzibar: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=1000&fit=crop&q=85",
  tarangire: "https://images.unsplash.com/photo-1700221824708-012001e5ccb8?w=1600&h=1000&fit=crop&q=85",
  manyara: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1600&h=1000&fit=crop&q=85",
};

// Aliases for shorter / legacy slugs → canonical slug
const slugAliases: Record<string, string> = {
  "serengeti": "serengeti-national-park",
  "ngorongoro": "ngorongoro-crater",
  "kilimanjaro": "mount-kilimanjaro",
  "zanzibar": "zanzibar-archipelago",
  "tarangire": "tarangire-national-park",
  "manyara": "lake-manyara-national-park",
  "lake-manyara": "lake-manyara-national-park",
};

const fallbackDestinations: Record<string, any> = {
  "serengeti-national-park": {
    name: "Serengeti National Park", slug: "serengeti-national-park", category: "National Park",
    description: "The Serengeti is one of the most famous wildlife sanctuaries in the world. Spanning 14,750 square kilometers, it hosts the spectacular Great Migration — over 1.5 million wildebeest, 200,000 zebras, and 300,000 Thomson's gazelle make a clockwise circuit through the ecosystem each year.\n\nThe park is home to the Big Five (lion, leopard, elephant, buffalo, rhino) along with cheetahs, giraffes, hippos, and over 500 bird species.",
    highlights: ["Great Migration", "Big Five", "Hot Air Balloons", "Endless Plains", "Kopje Rock Formations"],
    best_time_to_visit: "June - October (dry season for migration viewing), January - February (calving season)",
    entry_fee: "$60 per adult per 24 hours", imageKey: "serengeti",
  },
  "ngorongoro-crater": {
    name: "Ngorongoro Crater", slug: "ngorongoro-crater", category: "Conservation Area",
    description: "The Ngorongoro Crater is the world's largest unbroken volcanic caldera, measuring 19 kilometers across and 600 meters deep. This UNESCO World Heritage Site is often called 'Africa's Garden of Eden' for its extraordinary concentration of wildlife.\n\nApproximately 25,000 large animals live within the crater, including one of Africa's densest populations of black rhino.",
    highlights: ["UNESCO Site", "Crater Floor Safari", "Maasai Culture", "Black Rhino", "Flamingos"],
    best_time_to_visit: "Year-round (dry season June - October for best visibility)",
    entry_fee: "$70 per adult per entry", imageKey: "ngorongoro",
  },
  "mount-kilimanjaro": {
    name: "Mount Kilimanjaro", slug: "mount-kilimanjaro", category: "Mountain",
    description: "Mount Kilimanjaro, standing at 5,895 meters, is Africa's highest peak and the world's tallest free-standing mountain. This dormant stratovolcano offers one of the most accessible high-altitude trekking experiences on Earth.\n\nThe mountain features five distinct climate zones: cultivated farmland, rainforest, heather and moorland, alpine desert, and arctic summit.",
    highlights: ["Summit Trek", "5 Climate Zones", "Roof of Africa", "Machame Route", "Glaciers"],
    best_time_to_visit: "January - March, June - October (dry seasons)",
    entry_fee: "$70 per adult per day", imageKey: "kilimanjaro",
  },
  "zanzibar-archipelago": {
    name: "Zanzibar Archipelago", slug: "zanzibar-archipelago", category: "Island",
    description: "The Zanzibar Archipelago is a tropical paradise steeped in centuries of Swahili, Arab, Persian, Indian, and European cultural influences.\n\nStone Town, a UNESCO World Heritage Site, is a labyrinth of narrow alleys, ornate carved doors, bustling bazaars, and historic buildings.",
    highlights: ["Stone Town", "Spice Tours", "Diving & Snorkeling", "White Beaches", "Dolphin Watching"],
    best_time_to_visit: "June - October (dry season), December - February (hot and dry)",
    entry_fee: "Free (individual site fees apply)", imageKey: "zanzibar",
  },
  "tarangire-national-park": {
    name: "Tarangire National Park", slug: "tarangire-national-park", category: "National Park",
    description: "Tarangire National Park, covering 2,850 square kilometers, is famous for its massive elephant herds and iconic ancient baobab trees.\n\nDuring the dry season, the Tarangire River becomes a lifeline, drawing thousands of animals from the surrounding steppe.",
    highlights: ["Elephant Herds", "Baobab Trees", "Bird Watching", "Tarangire River", "550+ Bird Species"],
    best_time_to_visit: "June - October (dry season, best wildlife concentration)",
    entry_fee: "$45 per adult per 24 hours", imageKey: "tarangire",
  },
  "lake-manyara-national-park": {
    name: "Lake Manyara National Park", slug: "lake-manyara-national-park", category: "National Park",
    description: "Lake Manyara National Park is a compact gem along the Great Rift Valley escarpment. Despite its small size, it packs an incredible diversity of habitats and wildlife.\n\nThe park is renowned for its tree-climbing lions — one of only two populations in Africa known for this unusual behavior.",
    highlights: ["Tree-climbing Lions", "Flamingos", "Night Safari", "Groundwater Forest", "Hot Springs"],
    best_time_to_visit: "July - October (dry season), November - December (flamingo season)",
    entry_fee: "$45 per adult per 24 hours", imageKey: "manyara",
  },
};

export const Route = createFileRoute("/destinations/$slug")({
  component: DestinationDetailPage,
  head: ({ params }) => {
    const resolved = slugAliases[params.slug] || params.slug;
    const dest = fallbackDestinations[resolved];
    return {
      meta: [
        { title: `${dest?.name || "Destination"} — LegadoSafaris` },
        { name: "description", content: dest?.description?.slice(0, 155) || "Explore this amazing Tanzania destination." },
      ],
    };
  },
});

function DestinationDetailPage() {
  const { slug } = Route.useParams();
  const { user } = useAuth();
  const [destination, setDestination] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ name: "", rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const resolvedSlug = slugAliases[slug] || slug;
    const staticDest = fallbackDestinations[resolvedSlug];
    if (staticDest) {
      setDestination(staticDest);
      setLoading(false);
    }
    (async () => {
      try {
        const { data: dbDest } = await supabase.from("destinations").select("*").eq("slug", resolvedSlug).maybeSingle();
        if (dbDest) {
          setDestination(dbDest);
          const { data: revs } = await supabase.from("reviews").select("*").eq("destination_id", dbDest.id).eq("is_approved", true).order("created_at", { ascending: false });
          setReviews(revs || []);
        }
      } catch (e) {
        console.warn("Could not load destination from DB:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error("Please sign in to leave a review"); return; }
    setSubmitting(true);
    const { error } = await supabase.from("reviews").insert({
      user_id: user.id,
      destination_id: destination?.id || null,
      reviewer_name: reviewForm.name,
      rating: reviewForm.rating,
      comment: reviewForm.comment,
    });
    setSubmitting(false);
    if (error) { toast.error("Failed to submit review"); return; }
    toast.success("Review submitted! It will appear after admin approval.");
    setReviewForm({ name: "", rating: 5, comment: "" });
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen pt-20"><p>Loading...</p></div>;
  if (!destination) return (
    <div className="flex flex-col items-center justify-center min-h-screen pt-20">
      <h2 className="text-2xl font-bold mb-4">Destination not found</h2>
      <Button asChild><Link to="/destinations">← Back to Destinations</Link></Button>
    </div>
  );

  const heroImage = destination.image_url || localImages[destination.imageKey] || localImages.serengeti;
  const highlights = destination.highlights || [];

  return (
    <div>
      {/* Cinematic hero */}
      <div className="relative h-[70vh] min-h-[500px] overflow-hidden cinema-section">
        <img src={heroImage} alt={destination.name} className="absolute inset-0 w-full h-full object-cover animate-slow-zoom" />
        <div className="absolute inset-0 bg-cinema-overlay" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-20">
          <Badge className="bg-safari-gradient text-white mb-4 shadow-glow-gold border-0 uppercase tracking-widest text-[10px] px-3 py-1">{destination.category}</Badge>
          <h1 className="text-editorial text-5xl md:text-7xl font-bold text-white italic mb-3 max-w-4xl">{destination.name}</h1>
          <p className="text-white/80 mt-2 flex items-center gap-1.5 text-sm uppercase tracking-widest"><MapPin className="h-4 w-4" /> Tanzania</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <Button asChild variant="ghost" className="mb-8 -ml-3">
          <Link to="/destinations"><ArrowLeft className="h-4 w-4 mr-2" /> All Destinations</Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4 font-[var(--font-display)]">About this Destination</h2>
            {destination.description?.split("\n\n").map((p: string, i: number) => (
              <p key={i} className="text-muted-foreground mb-4 leading-relaxed">{p}</p>
            ))}

            {highlights.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3">Highlights</h3>
                <div className="flex flex-wrap gap-2">
                  {highlights.map((h: string) => <Badge key={h} variant="secondary">{h}</Badge>)}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {destination.best_time_to_visit && (
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm font-semibold flex items-center gap-2 mb-1"><Calendar className="h-4 w-4" /> Best Time to Visit</p>
                  <p className="text-sm text-muted-foreground">{destination.best_time_to_visit}</p>
                </CardContent>
              </Card>
            )}
            {destination.entry_fee && (
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm font-semibold flex items-center gap-2 mb-1"><DollarSign className="h-4 w-4" /> Entry Fee</p>
                  <p className="text-sm text-muted-foreground">{destination.entry_fee}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-12">
          <h3 className="text-xl font-bold mb-4 font-[var(--font-display)]">Reviews</h3>
          {reviews.length === 0 ? (
            <p className="text-muted-foreground">No reviews yet. Be the first to share your experience!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((r: any) => (
                <Card key={r.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold">{r.reviewer_name || "Traveler"}</p>
                      <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-safari-gold text-safari-gold" />)}</div>
                    </div>
                    <p className="text-muted-foreground text-sm">{r.comment}</p>
                    <p className="text-xs text-muted-foreground mt-2">{new Date(r.created_at).toLocaleDateString()}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Review Form */}
          <Card className="mt-6">
            <CardContent className="p-6">
              <h4 className="font-semibold mb-4">Leave a Review</h4>
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <Label>Your Name</Label>
                  <Input value={reviewForm.name} onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })} required />
                </div>
                <div>
                  <Label>Rating</Label>
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((r) => (
                      <button key={r} type="button" onClick={() => setReviewForm({ ...reviewForm, rating: r })}>
                        <Star className={`h-6 w-6 ${r <= reviewForm.rating ? "fill-safari-gold text-safari-gold" : "text-muted-foreground"}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Comment</Label>
                  <Textarea value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} required />
                </div>
                <Button type="submit" disabled={submitting} className="bg-safari-gradient text-primary-foreground">
                  {submitting ? "Submitting..." : "Submit Review"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Sticky bottom CTA — appears after hero scroll */}
      <StickyBookCTA
        to="/packages"
        label={`Explore ${destination.name} safaris`}
        subLabel="Curated packages · custom itineraries available"
        ctaText="Book this experience"
        appearAfter={500}
      />
    </div>
  );
}
