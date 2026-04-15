```import { useState, useEffect } from "react";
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
```


import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Globe, ChevronDown, User } from "lucide-react";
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
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const localeRef = useRef<HTMLDivElement>(null!);
  useClickOutside(localeRef, () => setLocaleOpen(false));

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Skip to main content — accessibility */}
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
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            aria-label="LegadoSafaris — Home"
          >
            <img
              src="/logo.png"
              alt="LegadoSafaris"
              className="h-9 w-auto"
              width={120}
              height={36}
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

          {/* Right side: locale picker + auth */}
          <div className="flex items-center gap-2">
            {/* ── Locale Picker (desktop) ── */}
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
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{languageNames[language]}</span>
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
                                className={`w-full text-left text-sm px-2 py-1 rounded-md transition-colors flex items-center justify-between gap-1 ${
                                  language === lang
                                    ? "bg-primary/10 text-primary font-medium"
                                    : "hover:bg-accent text-foreground/80"
                                }`}
                              >
                                {languageNames[lang as Language]}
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
                  {user.user_metadata?.role === "admin" && (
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
                    onClick={() => signOut()}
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
              {/* Nav links */}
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
                {/* Mobile Language selector */}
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
                          <option key={lang} value={lang}>{languageNames[lang as Language]}</option>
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
                    {user.user_metadata?.role === "admin" && (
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
                      onClick={() => { signOut(); setMobileOpen(false); }}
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
