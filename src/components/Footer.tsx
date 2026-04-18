import { Link } from "@tanstack/react-router";
import { useLocale } from "@/hooks/useLocale";
import { Facebook, Instagram, Youtube, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  const quickLinks = [
    { key: "nav.home", to: "/" },
    { key: "nav.destinations", to: "/destinations" },
    { key: "nav.packages", to: "/packages" },
    { key: "nav.about", to: "/about" },
    { key: "nav.blog", to: "/blog" },
  ];

  const adventures = [
    { label: "Serengeti Safari", to: "/destinations/serengeti-national-park" },
    { label: "Kilimanjaro Trek", to: "/destinations/mount-kilimanjaro" },
    { label: "Zanzibar Beach", to: "/destinations/zanzibar-archipelago" },
    { label: "Ngorongoro Crater", to: "/destinations/ngorongoro-crater" },
  ];

  return (
    <footer className="relative cinema-section overflow-hidden" role="contentinfo">
      {/* Top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cinema-gold/40 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-cinema-night" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5" aria-label="LegadoSafaris home">
              <img
                src="/logo.png"
                alt="LegadoSafaris"
                className="h-12 w-auto"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
              />
              <span className="font-bold text-2xl text-white text-editorial">
                Legado<span className="text-cinema-gold italic">Safaris</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 font-light">
              {t("footer.tagline")}
            </p>
            <div className="flex gap-3" aria-label={t("footer.followUs")}>
              {[
                { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                { Icon: Youtube, href: "https://youtube.com", label: "YouTube" },
                { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-full glass-panel text-white/70 hover:text-cinema-gold hover:scale-110 transition-all focus-ring-cinema"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-cinema-gold font-semibold mb-5 text-xs uppercase tracking-[0.3em]">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map(({ key, to }) => (
                <li key={key}>
                  <Link
                    to={to}
                    className="text-white/70 hover:text-cinema-gold text-sm transition-colors focus-ring-cinema"
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Adventures */}
          <div>
            <h3 className="text-cinema-gold font-semibold mb-5 text-xs uppercase tracking-[0.3em]">
              {t("footer.adventures")}
            </h3>
            <ul className="space-y-3">
              {adventures.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-white/70 hover:text-cinema-gold text-sm transition-colors focus-ring-cinema"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-cinema-gold font-semibold mb-5 text-xs uppercase tracking-[0.3em]">
              {t("footer.contact")}
            </h3>
            <ul className="space-y-4 text-white/70 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-cinema-gold mt-0.5 shrink-0" aria-hidden="true" />
                <span>Arusha, Tanzania</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-cinema-gold mt-0.5 shrink-0" aria-hidden="true" />
                <a href="tel:+255613127329" className="hover:text-cinema-gold transition-colors">
                  +255 613 127 329
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-cinema-gold mt-0.5 shrink-0" aria-hidden="true" />
                <a href="mailto:info@legadosafaris.com" className="hover:text-cinema-gold transition-colors break-all">
                  info@legadosafaris.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-cinema-gold mt-0.5 shrink-0" aria-hidden="true" />
                <span>Mon–Sat: 8:00 – 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-xs">
            © {year} LegadoSafaris. {t("footer.rights")}
          </p>
          <div className="flex gap-6">
            <a href="/privacy" className="text-white/50 hover:text-cinema-gold text-xs transition-colors">
              {t("footer.privacy")}
            </a>
            <a href="/terms" className="text-white/50 hover:text-cinema-gold text-xs transition-colors">
              {t("footer.terms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
