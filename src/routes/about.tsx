import { createFileRoute } from "@tanstack/react-router";
import { Heart, Globe, Shield, Users, Award, Leaf } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Us — LegadoSafaris" },
      { name: "description", content: "Founded in 2010, LegadoSafaris is Tanzania's premier safari operator. Meet the team behind cinematic luxury safaris." },
      { property: "og:title", content: "About — LegadoSafaris" },
      { property: "og:description", content: "Tanzanian-owned, conservation-driven, and dedicated to authentic luxury safari experiences." },
    ],
  }),
});

const team = [
  { name: "David Kimani", roleKey: "about.guide", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=85", experience: "12 years" },
  { name: "Aisha Mwangi", roleKey: "about.guide", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&q=85", experience: "9 years" },
  { name: "Samuel Osei", roleKey: "about.guide", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&q=85", experience: "15 years" },
];

function AboutPage() {
  const { t } = useLocale();

  const values = [
    { Icon: Heart, title: "Authentic Experiences", desc: "Genuine connections with nature and culture, never manufactured." },
    { Icon: Leaf, title: "Sustainable Tourism", desc: "Every safari protects Tanzania's ecosystems for future generations." },
    { Icon: Shield, title: "Safety First", desc: "Certified guides, fully equipped vehicles, non-negotiable standards." },
    { Icon: Globe, title: "Local Expertise", desc: "Born and raised in Tanzania, our team offers unmatched insider knowledge." },
    { Icon: Users, title: "Small Groups", desc: "Intimate safari experiences with groups of 6 or fewer." },
    { Icon: Award, title: "Award-Winning", desc: "East Africa's best safari operator for 5 consecutive years." },
  ];

  return (
    <main>
      {/* Cinematic hero */}
      <section className="relative cinema-section pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45 animate-slow-zoom"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&q=80)" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cinema-overlay" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <RevealOnScroll>
            <p className="text-cinema-gold font-semibold text-xs sm:text-sm uppercase tracking-[0.4em] mb-4">
              {t("about.label")}
            </p>
            <h1 className="text-editorial text-5xl sm:text-6xl md:text-7xl font-bold text-white italic mb-6">
              {t("about.title")}
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Founded in 2010 by Tanzanian naturalists, LegadoSafaris has grown from a single jeep to a world-class operator — driven by a deep love for Tanzania's wilderness.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Mission — light readable section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <RevealOnScroll>
              <p className="text-primary uppercase tracking-[0.3em] text-xs font-semibold mb-3">{t("about.mission")}</p>
              <h2 className="text-editorial text-3xl md:text-4xl font-bold text-foreground mb-5 italic">
                Crafting safaris that transform lives.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every booking directly supports local guides, lodges, and conservation projects.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe witnessing Tanzania's wildlife creates ambassadors for conservation. We educate, we protect, and we give back.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={150}>
              <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=85&fit=crop"
                  alt="Tanzania safari landscape with wildebeest"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Values — cinematic dark section */}
      <section className="cinema-section relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-72 bg-cinema-ember opacity-40" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <RevealOnScroll className="text-center mb-14">
            <p className="text-cinema-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4">Principles</p>
            <h2 className="text-editorial text-4xl md:text-5xl font-bold text-white italic">
              {t("about.values")}
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ Icon, title, desc }, i) => (
              <RevealOnScroll key={title} delay={i * 80}>
                <div className="glass-panel rounded-2xl p-7 h-full glow-hover">
                  <div className="w-12 h-12 rounded-xl bg-safari-gradient flex items-center justify-center mb-5 shadow-glow-gold">
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <RevealOnScroll className="text-center mb-12">
            <p className="text-primary uppercase tracking-[0.3em] text-xs font-semibold mb-3">Faces of the wild</p>
            <h2 className="text-editorial text-3xl md:text-4xl font-bold text-foreground italic">
              {t("about.team")}
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {team.map((member, i) => (
              <RevealOnScroll key={member.name} delay={i * 100} className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-5">
                  <div className="absolute inset-0 rounded-full bg-safari-gradient blur-xl opacity-40" aria-hidden="true" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="relative w-32 h-32 rounded-full object-cover shadow-xl ring-4 ring-background"
                    loading="lazy"
                    width={128}
                    height={128}
                  />
                </div>
                <h3 className="font-semibold text-foreground text-lg">{member.name}</h3>
                <p className="text-primary text-sm font-medium">{t(member.roleKey)}</p>
                <p className="text-muted-foreground text-xs">{member.experience}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
