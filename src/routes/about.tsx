import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Globe, Shield, Users, Award, Leaf } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [{ title: "About Us — LegadoSafaris" }],
  }),
});

const team = [
  {
    name: "David Kimani",
    roleKey: "about.guide",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80",
    experience: "12 years",
  },
  {
    name: "Aisha Mwangi",
    roleKey: "about.guide",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&q=80",
    experience: "9 years",
  },
  {
    name: "Samuel Osei",
    roleKey: "about.guide",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&q=80",
    experience: "15 years",
  },
];

function AboutPage() {
  const { t } = useLocale();

  const values = [
    { Icon: Heart, titleKey: "Authentic Experiences", descKey: "We believe in genuine connections with nature and culture, never manufactured." },
    { Icon: Leaf, titleKey: "Sustainable Tourism", descKey: "Every safari is designed to protect Tanzania's ecosystems for future generations." },
    { Icon: Shield, titleKey: "Safety First", descKey: "Your safety is non-negotiable. All guides are certified and vehicles fully equipped." },
    { Icon: Globe, titleKey: "Local Expertise", descKey: "Born and raised in Tanzania, our team offers unmatched insider knowledge." },
    { Icon: Users, titleKey: "Small Groups", descKey: "Intimate safari experiences with groups of 6 or fewer for a personal touch." },
    { Icon: Award, titleKey: "Award-Winning", descKey: "Recognised as East Africa's best safari operator for 5 consecutive years." },
  ];

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="relative py-20 bg-stone-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1600&q=80&fit=crop)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber-400 font-semibold text-sm uppercase tracking-widest mb-3"
          >
            {t("about.label")}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
          >
            {t("about.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Founded in 2010 by a team of Tanzanian naturalists, LegadoSafaris has grown from a single jeep to a world-class safari company — driven by a deep love for Tanzania's wilderness.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{t("about.mission")}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our mission is to craft safari experiences that transform lives — yours and the communities we work with. Every booking directly supports local guides, lodges, and conservation projects.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe that witnessing Tanzania's wildlife in its natural habitat creates ambassadors for conservation. That's why we go beyond tourism: we educate, we protect, and we give back.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80&fit=crop"
                alt="Tanzania safari landscape"
                className="w-full h-64 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-stone-50 dark:bg-stone-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-10">
            {t("about.values")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ Icon, titleKey, descKey }, i) => (
              <motion.div
                key={titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-background rounded-xl p-6 border border-border shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/30 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-amber-600" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{titleKey}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{descKey}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-10">
            {t("about.team")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-28 h-28 rounded-full object-cover mx-auto mb-4 shadow-md"
                  loading="lazy"
                  width={112}
                  height={112}
                />
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-amber-600 text-sm">{t(member.roleKey)}</p>
                <p className="text-muted-foreground text-sm">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
