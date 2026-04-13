import { useState, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X, LogOut, Shield, Globe, DollarSign } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useLocale, languageNames, currencyNames, type Language, type Currency } from "@/hooks/useLocale";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

const navKeys = [
  { key: "nav.home", to: "/" as const },
  { key: "nav.destinations", to: "/destinations" as const },
  { key: "nav.packages", to: "/packages" as const },
  { key: "nav.map", to: "/map" as const },
  { key: "nav.custom", to: "/custom-package" as const },
  { key: "nav.about", to: "/about" as const },
  { key: "nav.blog", to: "/blog" as const },
  { key: "nav.gallery", to: "/gallery" as const },
  { key: "nav.contact", to: "/contact" as const },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const { t, language, setLanguage, currency, setCurrency } = useLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate({ to: "/" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-transparent"}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2" aria-label="LegadoSafaris home">
          <img src="/logo.png" alt="LegadoSafaris logo" className="h-10 w-auto" />
          <span className="text-2xl font-bold font-[var(--font-display)]">
            <span className="text-gradient-safari">Legado</span>
            <span className={scrolled ? "text-foreground" : "text-primary-foreground"}>Safaris</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navKeys.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
              activeProps={{ className: "!text-primary" }}
            >
              {t(link.key)}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          {/* Language & Currency Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className={scrolled ? "text-foreground" : "text-primary-foreground"} aria-label="Change language and currency">
                <Globe className="h-4 w-4 mr-1" />
                <span className="text-xs uppercase">{language}</span>
                <span className="text-xs mx-1 opacity-50">|</span>
                <span className="text-xs">{currency}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel className="text-xs text-muted-foreground">Language</DropdownMenuLabel>
              {(Object.keys(languageNames) as Language[]).map((lang) => (
                <DropdownMenuItem key={lang} onClick={() => setLanguage(lang)} className={language === lang ? "font-bold" : ""}>
                  {languageNames[lang]}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="text-xs text-muted-foreground">Currency</DropdownMenuLabel>
              {(Object.keys(currencyNames) as Currency[]).map((cur) => (
                <DropdownMenuItem key={cur} onClick={() => setCurrency(cur)} className={currency === cur ? "font-bold" : ""}>
                  {currencyNames[cur]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <>
              {isAdmin && (
                <Button variant="outline" size="sm" onClick={() => navigate({ to: "/admin" })}>
                  <Shield className="h-4 w-4 mr-1" /> {t("nav.admin")}
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => navigate({ to: "/my-bookings" })}>
                {t("nav.myBookings")}
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout} aria-label={t("nav.signOut")}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button className="bg-safari-gradient text-primary-foreground" size="sm" onClick={() => navigate({ to: "/auth" })}>
              {t("nav.signIn")}
            </Button>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
          {isOpen ? <X className={scrolled ? "text-foreground" : "text-primary-foreground"} /> : <Menu className={scrolled ? "text-foreground" : "text-primary-foreground"} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-t"
            role="menu"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navKeys.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-foreground hover:text-primary py-2"
                  onClick={() => setIsOpen(false)}
                  role="menuitem"
                >
                  {t(link.key)}
                </Link>
              ))}

              {/* Mobile locale switcher */}
              <div className="flex gap-2 py-2 border-t border-border mt-2 pt-3">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="text-sm bg-muted rounded px-2 py-1.5 flex-1"
                  aria-label="Select language"
                >
                  {(Object.keys(languageNames) as Language[]).map((lang) => (
                    <option key={lang} value={lang}>{languageNames[lang]}</option>
                  ))}
                </select>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="text-sm bg-muted rounded px-2 py-1.5 flex-1"
                  aria-label="Select currency"
                >
                  {(Object.keys(currencyNames) as Currency[]).map((cur) => (
                    <option key={cur} value={cur}>{currencyNames[cur]}</option>
                  ))}
                </select>
              </div>

              {user ? (
                <>
                  {isAdmin && (
                    <Link to="/admin" className="text-sm font-medium text-foreground hover:text-primary py-2" onClick={() => setIsOpen(false)} role="menuitem">
                      {t("nav.admin")}
                    </Link>
                  )}
                  <Link to="/my-bookings" className="text-sm font-medium text-foreground hover:text-primary py-2" onClick={() => setIsOpen(false)} role="menuitem">
                    {t("nav.myBookings")}
                  </Link>
                  <Button variant="ghost" size="sm" onClick={() => { handleLogout(); setIsOpen(false); }}>
                    <LogOut className="h-4 w-4 mr-2" /> {t("nav.signOut")}
                  </Button>
                </>
              ) : (
                <Button className="bg-safari-gradient text-primary-foreground" size="sm" onClick={() => { navigate({ to: "/auth" }); setIsOpen(false); }}>
                  {t("nav.signIn")}
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
