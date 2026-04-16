import { Link } from "@tanstack/react-router";
import { useLocale } from "@/hooks/useLocale";
import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";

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
    { label: "Serengeti Safari", to: "/destinations/serengeti" },
    { label: "Kilimanjaro Trek", to: "/destinations/kilimanjaro" },
    { label: "Zanzibar Beach", to: "/destinations/zanzibar" },
    { label: "Ngorongoro Crater", to: "/destinations/ngorongoro" },
    { label: "Tarangire National Park", to: "/destinations/tarangire" },
  ];

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img
                src="/logo.png"
                alt="LegadoSafaris"
                className="h-10 w-auto"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
              />
              <span className="font-bold text-xl text-white">Legado<span className="text-amber-400">Safaris</span></span>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed mb-5">
              {t("footer.tagline")}
            </p>
            {/* Social icons */}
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
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-stone-800 hover:bg-amber-500 hover:text-white text-stone-400 transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map(({ key, to }) => (
                <li key={key}>
                  <Link
                    to={to}
                    className="text-stone-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Adventures */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t("footer.adventures")}
            </h3>
            <ul className="space-y-2">
              {adventures.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-stone-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t("footer.contact")}
            </h3>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li>
                <span className="block font-medium text-stone-300">{t("contact.address")}</span>
                Arusha, Tanzania
              </li>
              <li>
                <span className="block font-medium text-stone-300">{t("contact.phone.label")}</span>
                <a href="tel:+255123456789" className="hover:text-amber-400 transition-colors">
                  +255 123 456 789
                </a>
              </li>
              <li>
                <span className="block font-medium text-stone-300">Email</span>
                <a href="mailto:info@legadosafaris.com" className="hover:text-amber-400 transition-colors">
                  info@legadosafaris.com
                </a>
              </li>
              <li>
                <span className="block font-medium text-stone-300">{t("contact.hours")}</span>
                Mon–Sat: 8:00 – 18:00
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-xs">
            © {year} LegadoSafaris. {t("footer.rights")}
          </p>
          <div className="flex gap-5">
            <Link to="/privacy" className="text-stone-500 hover:text-stone-300 text-xs transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className="text-stone-500 hover:text-stone-300 text-xs transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
