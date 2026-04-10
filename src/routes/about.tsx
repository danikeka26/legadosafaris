import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Shield, Globe, Users, Award, TreePine } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const team = [
  { name: "Daniel Kazana", role: "Founder & Lead Guide", bio: "Born in Arusha, Daniel has led safaris for over 15 years across Tanzania's most iconic landscapes." },
  { name: "Amina Mwangi", role: "Operations Manager", bio: "Amina ensures every trip runs seamlessly, from airport pickup to your last sunset game drive." },
  { name: "Joseph Makundi", role: "Senior Safari Guide", bio: "With a wildlife biology degree and deep Maasai heritage, Joseph brings unmatched expertise to every safari." },
  { name: "Grace Lema", role: "Customer Experience", bio: "Grace works closely with travelers to design bespoke itineraries that exceed every expectation." },
];

const values = [
  { icon: Heart, title: "Passion for Wildlife", desc: "Every safari we lead is driven by a deep love for Tanzania's incredible biodiversity." },
  { icon: Shield, title: "Safety First", desc: "Licensed guides, well-maintained vehicles, and strict safety protocols on every adventure." },
  { icon: Globe, title: "Sustainable Tourism", desc: "We partner with local communities and conservation programs to protect Tanzania's natural heritage." },
  { icon: TreePine, title: "Eco-Friendly", desc: "Carbon-offset trips, minimal waste policies, and eco-certified lodge partnerships." },
  { icon: Award, title: "Award-Winning Service", desc: "Recognized by TripAdvisor, SafariBookings, and Tanzania Tourism Board for excellence." },
  { icon: Users, title: "Community Impact", desc: "10% of profits support local schools, healthcare, and wildlife conservation projects." },
];

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Us — LegadoSafaris" },
      { name: "description", content: "Learn about LegadoSafaris, our story, team, and commitment to sustainable safari tourism in Tanzania." },
      { property: "og:title", content: "About Us — LegadoSafaris" },
      { property: "og:description", content: "Learn about LegadoSafaris — crafting unforgettable African adventures since 2010." },
    ],
  }),
});

function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-[40vh] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&h=600&fit=crop" alt="Tanzania Serengeti landscape" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-safari-gold font-medium uppercase tracking-wide mb-2">Our Story</p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground font-[var(--font-display)]">About LegadoSafaris</h1>
          <p className="text-primary-foreground/80 mt-2">Crafting unforgettable African adventures since 2010</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Story */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 font-[var(--font-display)]">Our Journey</h2>
          <p className="text-muted-foreground mb-4">LegadoSafaris was founded in 2010 in Arusha, the gateway to Tanzania's legendary northern safari circuit. What started as a small family operation with a single Land Cruiser has grown into one of Tanzania's most trusted safari companies.</p>
          <p className="text-muted-foreground mb-4">Over the past decade, we've guided thousands of travelers from over 60 countries through the Serengeti's Great Migration, up the slopes of Mount Kilimanjaro, and across the turquoise waters of Zanzibar.</p>
          <p className="text-muted-foreground">Today, we offer a full range of safari experiences — from budget camping safaris to luxury lodge stays — all led by experienced, certified Tanzanian guides who share a genuine passion for their homeland's extraordinary wildlife and cultures.</p>
        </motion.div>

        {/* Mission */}
        <div className="bg-safari-gradient text-primary-foreground p-8 rounded-xl text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 font-[var(--font-display)]">Our Mission</h2>
          <p>To share the magic of Tanzania's wild places with the world while empowering local communities and protecting the ecosystems that make these experiences possible — one safari at a time.</p>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 font-[var(--font-display)]">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <Card key={v.title}>
                <CardContent className="p-6 text-center">
                  <v.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-8 font-[var(--font-display)]">Meet the Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m) => (
              <Card key={m.name}>
                <CardContent className="p-6 text-center">
                  <div className="h-16 w-16 rounded-full bg-safari-gradient flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto mb-3">
                    {m.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="text-sm text-primary mb-2">{m.role}</p>
                  <p className="text-xs text-muted-foreground">{m.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
