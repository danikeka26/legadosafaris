import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

const Footer = () => {
  const { t } = useLocale();

  return (
    <footer className="bg-safari-earth text-safari-cream" role="contentinfo">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="LegadoSafaris logo" className="h-10 w-auto" />
              <h3 className="text-xl font-bold font-[var(--font-display)]">
                <span className="text-gradient-safari">Legado</span>Safaris
              </h3>
            </div>
            <p className="text-sm opacity-80">
              {t("footer.tagline")}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t("footer.quickLinks")}</h4>
            <nav className="flex flex-col gap-2 text-sm opacity-80" aria-label="Footer quick links">
              <Link to="/destinations" className="hover:opacity-100">{t("nav.destinations")}</Link>
              <Link to="/packages" className="hover:opacity-100">{t("nav.packages")}</Link>
              <Link to="/about" className="hover:opacity-100">{t("nav.about")}</Link>
              <Link to="/contact" className="hover:opacity-100">{t("nav.contact")}</Link>
            </nav>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t("footer.adventures")}</h4>
            <nav className="flex flex-col gap-2 text-sm opacity-80" aria-label="Footer adventure links">
              <Link to="/custom-package" className="hover:opacity-100">{t("nav.custom")}</Link>
              <Link to="/map" className="hover:opacity-100">{t("nav.map")}</Link>
              <Link to="/gallery" className="hover:opacity-100">{t("nav.gallery")}</Link>
              <Link to="/blog" className="hover:opacity-100">{t("nav.blog")}</Link>
            </nav>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t("footer.contact")}</h4>
            <address className="flex flex-col gap-2 text-sm opacity-80 not-italic">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4" aria-hidden="true" /><a href="mailto:info@legadosafaris.com" className="hover:opacity-100">info@legadosafaris.com</a></div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4" aria-hidden="true" /><a href="tel:+255613127329" className="hover:opacity-100">+255 613 127 329</a></div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" /><span>Arusha, Tanzania</span></div>
            </address>
          </div>
        </div>
        <div className="border-t border-safari-cream/20 mt-8 pt-6 text-center text-sm opacity-60">
          © {new Date().getFullYear()} LegadoSafaris. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
