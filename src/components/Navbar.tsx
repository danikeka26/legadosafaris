import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Globe, ChevronDown, User, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  useLocale,
  languageNames,
  currencyNames,
  languageGroups,
  currencyGroups,
  type Language,
  type Currency,
} from "@/hooks/useLocale";
import { useAuth } from "@/hooks/useAuth";

// Currency symbol per code (for compact dropdown trigger)
const currencySymbols: Record<Currency, string> = {
  USD: "$", EUR: "€", GBP: "£", TZS: "TSh", CHF: "₣", SEK: "kr",
  NOK: "kr", DKK: "kr", PLN: "zł", CZK: "Kč", JPY: "¥", CNY: "¥",
  KRW: "₩", AED: "د.إ", AUD: "A$", CAD: "C$", BRL: "R$", RUB: "₽",
  HUF: "Ft", HKD: "HK$",
};

const navLinks = [
  { key: "nav.home", to: "/" },
  { key: "nav.destinations", to: "/destinations" },
  { key: "nav.packages", to: "/packages" },
  { key: "nav.map", to: "/map" },
  { key: "nav.custom", to: "/custom-package" },
  { key: "nav.about", to: "/about" },
  { key: "nav.gallery", to: "/gallery" },
  { key: "nav.contact", to: "/contact" },
];

// Flag emoji per language
const languageFlags: Record<Language, string> = {
  en: "🇬🇧", de: "🇩🇪", fr: "🇫🇷", sw: "🇹🇿", es: "🇪🇸", it: "🇮🇹",
  nl: "🇳🇱", pt: "🇵🇹", pl: "🇵🇱", zh: "🇨🇳", ja: "🇯🇵", ko: "🇰🇷",
  ar: "🇸🇦", ru: "🇷🇺", sv: "🇸🇪", da: "🇩🇰", no: "🇳🇴", fi: "🇫🇮",
  cs: "🇨🇿", hu: "🇭🇺",
};

function useClickOutside(ref: React.RefObject<HTMLElement>, handler: () => void) {
  useEffect(() => {
    const listener = (e: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(e.target as Node)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

const Navbar = () => {
  const { t, language, currency, setLanguage, setCurrency } = useLocale();
  const { user, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [curOpen, setCurOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null!);
  const curRef = useRef<HTMLDivElement>(null!);
  useClickOutside(langRef, () => setLangOpen(false));
  useClickOutside(curRef, () => setCurOpen(false));

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[200] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border/40 shadow-sm"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-18 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo — larger */}
          <Link
            to="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            aria-label="LegadoSafaris — Home"
          >
            <img
              src="/logo.png"
              alt="LegadoSafaris"
              className="h-12 md:h-14 w-auto"
              width={160}
              height={56}
              loading="eager"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <span className={`font-bold text-lg tracking-tight hidden sm:block ${scrolled ? "text-foreground" : "text-white drop-shadow"}`}>
              Legado<span className="text-safari-brown">Safaris</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0" role="list">
            {navLinks.map(({ key, to }) => (
              <li key={key}>
                <Link
                  to={to}
                  className={`px-2.5 py-1.5 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    scrolled
                      ? "text-foreground/80 hover:text-foreground hover:bg-accent"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                  activeProps={{ className: "text-safari-gold font-semibold" }}
                  aria-current="page"
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side: flag locale picker + auth */}
          <div className="flex items-center gap-2">
            {/* ── Flag Locale Picker (desktop) ── */}
            <div className="relative hidden md:block" ref={localeRef}>
              <button
                onClick={() => setLocaleOpen((v) => !v)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[36px] ${
                  scrolled
                    ? "text-foreground/80 hover:bg-accent"
                    : "text-white/90 hover:bg-white/10"
                }`}
                aria-expanded={localeOpen}
                aria-haspopup="dialog"
                aria-label={`Language: ${languageNames[language]}. Currency: ${currency}. Click to change`}
              >
                <span className="text-lg leading-none" aria-hidden="true">{languageFlags[language]}</span>
                <span className="hidden sm:inline">{languageNames[language]}</span>
                <span className="text-xs opacity-60">/ {currency}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${localeOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>

              {localeOpen && (
                <div
                  className="absolute right-0 top-full mt-1.5 w-80 bg-popover border border-border rounded-xl shadow-2xl z-50 p-4"
                  role="dialog"
                  aria-label="Language and currency selector"
                >
                  <div className="grid grid-cols-2 gap-4">
                    {/* Language column */}
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Language
                      </p>
                      <ScrollArea className="h-52">
                        {Object.entries(languageGroups).map(([group, langs]) => (
                          <div key={group} className="mb-2">
                            <p className="text-[10px] uppercase text-muted-foreground/60 font-medium px-1 mb-1 tracking-wider">
                              {group}
                            </p>
                            {langs.map((lang) => (
                              <button
                                key={lang}
                                onClick={() => {
                                  setLanguage(lang as Language);
                                  setLocaleOpen(false);
                                }}
                                className={`w-full text-left text-sm px-2 py-1 rounded-md transition-colors flex items-center gap-2 ${
                                  language === lang
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "hover:bg-accent text-foreground/80"
                                }`}
                              >
                                <span className="text-base leading-none">{languageFlags[lang as Language]}</span>
                                <span className="flex-1">{languageNames[lang as Language]}</span>
                                {language === lang && (
                                  <span className="text-primary text-xs font-bold" aria-hidden="true">✓</span>
                                )}
                              </button>
                            ))}
                          </div>
                        ))}
                      </ScrollArea>
                    </div>

                    {/* Currency column */}
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Currency
                      </p>
                      <ScrollArea className="h-52">
                        {Object.entries(currencyGroups).map(([group, curs]) => (
                          <div key={group} className="mb-2">
                            <p className="text-[10px] uppercase text-muted-foreground/60 font-medium px-1 mb-1 tracking-wider">
                              {group}
                            </p>
                            {curs.map((cur) => (
                              <button
                                key={cur}
                                onClick={() => {
                                  setCurrency(cur as Currency);
                                  setLocaleOpen(false);
                                }}
                                className={`w-full text-left text-sm px-2 py-1 rounded-md transition-colors flex items-center justify-between gap-1 ${
                                  currency === cur
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "hover:bg-accent text-foreground/80"
                                }`}
                              >
                                {currencyNames[cur as Currency]}
                                {currency === cur && (
                                  <span className="text-primary text-xs font-bold" aria-hidden="true">✓</span>
                                )}
                              </button>
                            ))}
                          </div>
                        ))}
                      </ScrollArea>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Auth button (desktop) */}
            <div className="hidden md:flex items-center gap-2">
              {user ? (
                <>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[36px] flex items-center ${
                        scrolled ? "text-foreground/80 hover:bg-accent" : "text-white/90 hover:bg-white/10"
                      }`}
                    >
                      {t("nav.admin")}
                    </Link>
                  )}
                  <Link
                    to="/my-bookings"
                    className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[36px] flex items-center ${
                      scrolled ? "text-foreground/80 hover:bg-accent" : "text-white/90 hover:bg-white/10"
                    }`}
                  >
                    <User className="h-4 w-4 mr-1.5" aria-hidden="true" />
                    {t("nav.myBookings")}
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => logout()}
                    className="min-h-[36px] text-sm"
                  >
                    {t("nav.signOut")}
                  </Button>
                </>
              ) : (
                <Button
                  asChild
                  size="sm"
                  className="bg-safari-gradient text-white min-h-[36px] text-sm shadow-md"
                >
                  <Link to="/auth">{t("nav.signIn")}</Link>
                </Button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className={`lg:hidden p-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[44px] min-w-[44px] flex items-center justify-center ${
                scrolled ? "text-foreground hover:bg-accent" : "text-white hover:bg-white/10"
              }`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* ── MOBILE MENU ── */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden bg-background/98 backdrop-blur-md border-t border-border/40 shadow-xl"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {navLinks.map(({ key, to }) => (
                <Link
                  key={key}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center text-base font-medium text-foreground/80 hover:text-foreground hover:bg-accent px-3 py-2.5 rounded-lg transition-colors min-h-[44px]"
                  activeProps={{ className: "text-safari-gold bg-safari-gold/10 font-semibold" }}
                >
                  {t(key)}
                </Link>
              ))}

              <div className="border-t border-border/40 my-3 pt-3 space-y-3">
                {/* Mobile Language selector with flags */}
                <div>
                  <label htmlFor="mobile-lang" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 px-1">
                    Language
                  </label>
                  <select
                    id="mobile-lang"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as Language)}
                    className="w-full text-sm border border-border rounded-lg px-3 py-2.5 bg-background text-foreground min-h-[44px] focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-label="Select language"
                  >
                    {Object.entries(languageGroups).map(([group, langs]) => (
                      <optgroup key={group} label={group}>
                        {langs.map((lang) => (
                          <option key={lang} value={lang}>{languageFlags[lang as Language]} {languageNames[lang as Language]}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                {/* Mobile Currency selector */}
                <div>
                  <label htmlFor="mobile-currency" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 px-1">
                    Currency
                  </label>
                  <select
                    id="mobile-currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as Currency)}
                    className="w-full text-sm border border-border rounded-lg px-3 py-2.5 bg-background text-foreground min-h-[44px] focus:outline-none focus:ring-2 focus:ring-primary"
                    aria-label="Select currency"
                  >
                    {Object.entries(currencyGroups).map(([group, curs]) => (
                      <optgroup key={group} label={group}>
                        {curs.map((cur) => (
                          <option key={cur} value={cur}>{currencyNames[cur as Currency]}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                {/* Mobile auth */}
                {user ? (
                  <div className="space-y-1">
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center w-full text-base font-medium text-foreground/80 hover:text-foreground hover:bg-accent px-3 py-2.5 rounded-lg transition-colors min-h-[44px]"
                      >
                        {t("nav.admin")}
                      </Link>
                    )}
                    <Link
                      to="/my-bookings"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 w-full text-base font-medium text-foreground/80 hover:text-foreground hover:bg-accent px-3 py-2.5 rounded-lg transition-colors min-h-[44px]"
                    >
                      <User className="h-4 w-4" aria-hidden="true" />
                      {t("nav.myBookings")}
                    </Link>
                    <button
                      onClick={() => { logout(); setMobileOpen(false); }}
                      className="flex items-center w-full text-base font-medium text-destructive hover:bg-destructive/10 px-3 py-2.5 rounded-lg transition-colors min-h-[44px]"
                    >
                      {t("nav.signOut")}
                    </button>
                  </div>
                ) : (
                  <Button
                    asChild
                    className="w-full bg-safari-gradient text-white min-h-[48px] text-base shadow-md"
                  >
                    <Link to="/auth" onClick={() => setMobileOpen(false)}>
                      {t("nav.signIn")}
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
