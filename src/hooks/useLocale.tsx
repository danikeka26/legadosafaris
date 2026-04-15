```import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Language = "en" | "de" | "fr" | "sw";
export type Currency = "USD" | "EUR" | "GBP" | "TZS";

interface LocaleContextType {
  language: Language;
  currency: Currency;
  setLanguage: (lang: Language) => void;
  setCurrency: (cur: Currency) => void;
  t: (key: string) => string;
  formatPrice: (usd: number) => string;
}

const exchangeRates: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  TZS: 2650,
};

const currencySymbols: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  TZS: "TSh",
};

const geoToCurrency: Record<string, Currency> = {
  DE: "EUR", AT: "EUR", FR: "EUR", IT: "EUR", ES: "EUR", NL: "EUR", BE: "EUR", PT: "EUR", IE: "EUR", FI: "EUR", GR: "EUR",
  GB: "GBP",
  TZ: "TZS", KE: "TZS",
  US: "USD", CA: "USD",
};

const geoToLanguage: Record<string, Language> = {
  DE: "de", AT: "de", CH: "de",
  FR: "fr", BE: "fr",
  TZ: "sw", KE: "sw",
};

const LocaleContext = createContext<LocaleContextType>({
  language: "en",
  currency: "USD",
  setLanguage: () => {},
  setCurrency: () => {},
  t: (key) => key,
  formatPrice: (usd) => `$${usd}`,
});

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.destinations": "Destinations",
    "nav.packages": "Packages",
    "nav.map": "Map",
    "nav.custom": "Custom Trip",
    "nav.about": "About",
    "nav.blog": "Blog",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",
    "nav.signIn": "Sign In",
    "nav.signOut": "Sign Out",
    "nav.admin": "Admin",
    "nav.myBookings": "My Bookings",
    "hero.subtitle": "Discover the wild beauty",
    "hero.title1": "Explore the Heart of",
    "hero.title2": "Tanzania",
    "hero.desc": "From the endless Serengeti plains to the pristine beaches of Zanzibar, experience unforgettable safari adventures and cultural journeys.",
    "hero.cta1": "Explore Packages",
    "hero.cta2": "Build Custom Trip",
    "dest.label": "Explore Tanzania",
    "dest.title": "Top Destinations",
    "dest.viewAll": "View All Destinations",
    "pkg.label": "Our Adventures",
    "pkg.title": "Popular Packages",
    "pkg.viewAll": "All Packages",
    "pkg.viewDetails": "View Details",
    "pkg.days": "days",
    "pkg.max": "Max",
    "test.label": "Traveler Stories",
    "test.title": "What Our Guests Say",
    "news.title": "Stay Updated",
    "news.desc": "Get the latest travel tips, exclusive deals, and Tanzania adventure guides.",
    "news.placeholder": "Enter your email",
    "news.cta": "Subscribe",
    "footer.tagline": "Crafting unforgettable safari adventures in Tanzania since 2010.",
    "footer.quickLinks": "Quick Links",
    "footer.adventures": "Adventures",
    "footer.contact": "Contact",
    "footer.rights": "All rights reserved.",
    "packages.title": "Tour Packages",
    "packages.subtitle": "Choose from curated safari experiences or build your own custom trip.",
    "packages.label": "Adventures",
    "packages.all": "All",
    "packages.easy": "Easy",
    "packages.moderate": "Moderate",
    "packages.challenging": "Challenging",
    "packages.included": "Included:",
    "packages.bookNow": "Book Now",
    "packages.customCta": "Can't find the perfect trip?",
    "packages.buildCustom": "Build a Custom Package",
    "perPerson": "/person",
  },
  de: {
    "nav.home": "Startseite",
    "nav.destinations": "Reiseziele",
    "nav.packages": "Pakete",
    "nav.map": "Karte",
    "nav.custom": "Individuelle Reise",
    "nav.about": "Über uns",
    "nav.blog": "Blog",
    "nav.gallery": "Galerie",
    "nav.contact": "Kontakt",
    "nav.signIn": "Anmelden",
    "nav.signOut": "Abmelden",
    "nav.admin": "Admin",
    "nav.myBookings": "Meine Buchungen",
    "hero.subtitle": "Entdecke die wilde Schönheit",
    "hero.title1": "Entdecke das Herz von",
    "hero.title2": "Tansania",
    "hero.desc": "Von den endlosen Serengeti-Ebenen bis zu den unberührten Stränden von Sansibar — erlebe unvergessliche Safari-Abenteuer und kulturelle Reisen.",
    "hero.cta1": "Pakete entdecken",
    "hero.cta2": "Individuelle Reise",
    "dest.label": "Tansania entdecken",
    "dest.title": "Top-Reiseziele",
    "dest.viewAll": "Alle Reiseziele",
    "pkg.label": "Unsere Abenteuer",
    "pkg.title": "Beliebte Pakete",
    "pkg.viewAll": "Alle Pakete",
    "pkg.viewDetails": "Details ansehen",
    "pkg.days": "Tage",
    "pkg.max": "Max",
    "test.label": "Reiseberichte",
    "test.title": "Was unsere Gäste sagen",
    "news.title": "Bleib informiert",
    "news.desc": "Erhalte die neuesten Reisetipps, exklusive Angebote und Tansania-Abenteuer-Guides.",
    "news.placeholder": "Deine E-Mail-Adresse",
    "news.cta": "Abonnieren",
    "footer.tagline": "Unvergessliche Safari-Abenteuer in Tansania seit 2010.",
    "footer.quickLinks": "Schnellzugriff",
    "footer.adventures": "Abenteuer",
    "footer.contact": "Kontakt",
    "footer.rights": "Alle Rechte vorbehalten.",
    "packages.title": "Reisepakete",
    "packages.subtitle": "Wähle aus kuratierten Safari-Erlebnissen oder erstelle deine eigene Reise.",
    "packages.label": "Abenteuer",
    "packages.all": "Alle",
    "packages.easy": "Einfach",
    "packages.moderate": "Mittel",
    "packages.challenging": "Anspruchsvoll",
    "packages.included": "Inklusive:",
    "packages.bookNow": "Jetzt buchen",
    "packages.customCta": "Nicht das Richtige gefunden?",
    "packages.buildCustom": "Individuelles Paket erstellen",
    "perPerson": "/Person",
  },
  fr: {
    "nav.home": "Accueil",
    "nav.destinations": "Destinations",
    "nav.packages": "Forfaits",
    "nav.map": "Carte",
    "nav.custom": "Voyage sur mesure",
    "nav.about": "À propos",
    "nav.blog": "Blog",
    "nav.gallery": "Galerie",
    "nav.contact": "Contact",
    "nav.signIn": "Se connecter",
    "nav.signOut": "Se déconnecter",
    "nav.admin": "Admin",
    "nav.myBookings": "Mes réservations",
    "hero.subtitle": "Découvrez la beauté sauvage",
    "hero.title1": "Explorez le cœur de la",
    "hero.title2": "Tanzanie",
    "hero.desc": "Des plaines infinies du Serengeti aux plages immaculées de Zanzibar, vivez des aventures safari inoubliables et des voyages culturels.",
    "hero.cta1": "Explorer les forfaits",
    "hero.cta2": "Voyage sur mesure",
    "dest.label": "Explorer la Tanzanie",
    "dest.title": "Destinations populaires",
    "dest.viewAll": "Toutes les destinations",
    "pkg.label": "Nos aventures",
    "pkg.title": "Forfaits populaires",
    "pkg.viewAll": "Tous les forfaits",
    "pkg.viewDetails": "Voir les détails",
    "pkg.days": "jours",
    "pkg.max": "Max",
    "test.label": "Témoignages",
    "test.title": "Ce que disent nos voyageurs",
    "news.title": "Restez informé",
    "news.desc": "Recevez les derniers conseils de voyage, offres exclusives et guides d'aventure en Tanzanie.",
    "news.placeholder": "Votre adresse e-mail",
    "news.cta": "S'abonner",
    "footer.tagline": "Des aventures safari inoubliables en Tanzanie depuis 2010.",
    "footer.quickLinks": "Liens rapides",
    "footer.adventures": "Aventures",
    "footer.contact": "Contact",
    "footer.rights": "Tous droits réservés.",
    "packages.title": "Forfaits",
    "packages.subtitle": "Choisissez parmi nos safaris ou créez votre propre voyage.",
    "packages.label": "Aventures",
    "packages.all": "Tous",
    "packages.easy": "Facile",
    "packages.moderate": "Modéré",
    "packages.challenging": "Difficile",
    "packages.included": "Inclus :",
    "packages.bookNow": "Réserver",
    "packages.customCta": "Pas trouvé le voyage idéal ?",
    "packages.buildCustom": "Créer un forfait personnalisé",
    "perPerson": "/personne",
  },
  sw: {
    "nav.home": "Nyumbani",
    "nav.destinations": "Maeneo",
    "nav.packages": "Vifurushi",
    "nav.map": "Ramani",
    "nav.custom": "Safari ya Kibinafsi",
    "nav.about": "Kuhusu",
    "nav.blog": "Blogu",
    "nav.gallery": "Picha",
    "nav.contact": "Wasiliana",
    "nav.signIn": "Ingia",
    "nav.signOut": "Ondoka",
    "nav.admin": "Msimamizi",
    "nav.myBookings": "Nafasi Zangu",
    "hero.subtitle": "Gundua uzuri wa porini",
    "hero.title1": "Chunguza Moyo wa",
    "hero.title2": "Tanzania",
    "hero.desc": "Kutoka tambarare za Serengeti hadi fukwe za Zanzibar, furahia safari za kusisimua na safari za kitamaduni.",
    "hero.cta1": "Tazama Vifurushi",
    "hero.cta2": "Safari ya Kibinafsi",
    "dest.label": "Chunguza Tanzania",
    "dest.title": "Maeneo Bora",
    "dest.viewAll": "Tazama Maeneo Yote",
    "pkg.label": "Safari Zetu",
    "pkg.title": "Vifurushi Maarufu",
    "pkg.viewAll": "Vifurushi Vyote",
    "pkg.viewDetails": "Tazama Maelezo",
    "pkg.days": "siku",
    "pkg.max": "Max",
    "test.label": "Hadithi za Wasafiri",
    "test.title": "Wageni Wetu Wanasemaje",
    "news.title": "Pata Habari",
    "news.desc": "Pata vidokezo vya kusafiri, ofa za kipekee, na miongozo ya safari ya Tanzania.",
    "news.placeholder": "Barua pepe yako",
    "news.cta": "Jiandikishe",
    "footer.tagline": "Tunaandaa safari za kusisimua Tanzania tangu 2010.",
    "footer.quickLinks": "Viungo vya Haraka",
    "footer.adventures": "Safari",
    "footer.contact": "Wasiliana",
    "footer.rights": "Haki zote zimehifadhiwa.",
    "packages.title": "Vifurushi vya Safari",
    "packages.subtitle": "Chagua kutoka vifurushi vyetu au unda safari yako mwenyewe.",
    "packages.label": "Safari",
    "packages.all": "Zote",
    "packages.easy": "Rahisi",
    "packages.moderate": "Wastani",
    "packages.challenging": "Changamoto",
    "packages.included": "Inajumuisha:",
    "packages.bookNow": "Hifadhi Sasa",
    "packages.customCta": "Hukupata safari inayofaa?",
    "packages.buildCustom": "Unda Kifurushi cha Kibinafsi",
    "perPerson": "/mtu",
  },
};

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    if (detected) return;
    // Detect from browser timezone/language as a heuristic
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      const browserLang = navigator.language?.substring(0, 2) || "en";

      // Map timezone to country code heuristic
      let countryCode = "US";
      if (tz.startsWith("Europe/Berlin") || tz.startsWith("Europe/Vienna")) countryCode = "DE";
      else if (tz.startsWith("Europe/Paris")) countryCode = "FR";
      else if (tz.startsWith("Europe/London")) countryCode = "GB";
      else if (tz.startsWith("Africa/Dar_es_Salaam") || tz.startsWith("Africa/Nairobi")) countryCode = "TZ";
      else if (tz.startsWith("Europe/Rome")) countryCode = "IT";
      else if (tz.startsWith("Europe/Madrid")) countryCode = "ES";
      else if (tz.startsWith("Europe/Amsterdam")) countryCode = "NL";
      else if (browserLang === "de") countryCode = "DE";
      else if (browserLang === "fr") countryCode = "FR";
      else if (browserLang === "sw") countryCode = "TZ";

      const detectedCurrency = geoToCurrency[countryCode] || "USD";
      const detectedLanguage = geoToLanguage[countryCode] || "en";

      setCurrency(detectedCurrency);
      setLanguage(detectedLanguage);
    } catch {
      // fallback to defaults
    }
    setDetected(true);
  }, [detected]);

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const formatPrice = (usd: number): string => {
    const converted = Math.round(usd * exchangeRates[currency]);
    const sym = currencySymbols[currency];
    if (currency === "TZS") {
      return `${sym} ${converted.toLocaleString()}`;
    }
    return `${sym}${converted.toLocaleString()}`;
  };

  return (
    <LocaleContext.Provider value={{ language, currency, setLanguage, setCurrency, t, formatPrice }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => useContext(LocaleContext);

export const languageNames: Record<Language, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  sw: "Kiswahili",
};

export const currencyNames: Record<Currency, string> = {
  USD: "USD ($)",
  EUR: "EUR (€)",
  GBP: "GBP (£)",
  TZS: "TZS (TSh)",
};
```


import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Language =
  | "en" | "de" | "fr" | "sw" | "es" | "it" | "nl" | "pt" | "pl"
  | "zh" | "ja" | "ko" | "ar" | "ru" | "sv" | "da" | "no" | "fi" | "cs" | "hu";

export type Currency =
  | "USD" | "EUR" | "GBP" | "TZS" | "CHF" | "SEK" | "NOK" | "DKK"
  | "PLN" | "CZK" | "JPY" | "CNY" | "KRW" | "AED" | "AUD" | "CAD"
  | "BRL" | "RUB" | "HUF" | "HKD";

interface LocaleContextType {
  language: Language;
  currency: Currency;
  setLanguage: (lang: Language) => void;
  setCurrency: (cur: Currency) => void;
  t: (key: string) => string;
  formatPrice: (usd: number) => string;
}

const exchangeRates: Record<Currency, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, TZS: 2650, CHF: 0.89, SEK: 10.5,
  NOK: 10.7, DKK: 6.9, PLN: 3.95, CZK: 22.8, JPY: 149, CNY: 7.24,
  KRW: 1320, AED: 3.67, AUD: 1.53, CAD: 1.36, BRL: 5.0, RUB: 90,
  HUF: 360, HKD: 7.82,
};

const currencySymbols: Record<Currency, string> = {
  USD: "$", EUR: "€", GBP: "£", TZS: "TSh", CHF: "CHF", SEK: "kr",
  NOK: "kr", DKK: "kr", PLN: "zł", CZK: "Kč", JPY: "¥", CNY: "¥",
  KRW: "₩", AED: "AED", AUD: "A$", CAD: "C$", BRL: "R$", RUB: "₽",
  HUF: "Ft", HKD: "HK$",
};

// Grouped currencies for UI display
export const currencyGroups: Record<string, Currency[]> = {
  "Africa": ["TZS"],
  "Americas": ["USD", "CAD", "BRL"],
  "Europe": ["EUR", "GBP", "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "RUB"],
  "Asia & Pacific": ["JPY", "CNY", "KRW", "AED", "AUD", "HKD"],
};

// Grouped languages for UI display
export const languageGroups: Record<string, Language[]> = {
  "Africa": ["sw", "ar"],
  "Europe – West": ["en", "de", "fr", "es", "it", "nl", "pt"],
  "Europe – North": ["sv", "da", "no", "fi"],
  "Europe – East": ["pl", "cs", "hu", "ru"],
  "Asia": ["zh", "ja", "ko"],
};

const geoToCurrency: Record<string, Currency> = {
  DE: "EUR", AT: "EUR", FR: "EUR", IT: "EUR", ES: "EUR", NL: "EUR", BE: "EUR",
  PT: "EUR", IE: "EUR", FI: "EUR", GR: "EUR", LU: "EUR", SK: "EUR", SI: "EUR",
  EE: "EUR", LV: "EUR", LT: "EUR", MT: "EUR", CY: "EUR",
  GB: "GBP", TZ: "TZS", KE: "TZS", US: "USD", MX: "USD", CH: "CHF",
  SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", CZ: "CZK", JP: "JPY",
  CN: "CNY", KR: "KRW", AE: "AED", SA: "AED", QA: "AED", KW: "AED",
  AU: "AUD", NZ: "AUD", CA: "CAD", BR: "BRL", RU: "RUB", HU: "HUF", HK: "HKD",
};

const geoToLanguage: Record<string, Language> = {
  DE: "de", AT: "de", CH: "de", FR: "fr", BE: "fr", TZ: "sw", KE: "sw",
  ES: "es", MX: "es", AR: "es", CO: "es", PE: "es", CL: "es",
  IT: "it", NL: "nl", PT: "pt", BR: "pt", PL: "pl",
  CN: "zh", TW: "zh", HK: "zh", JP: "ja", KR: "ko",
  AE: "ar", SA: "ar", EG: "ar", QA: "ar", KW: "ar",
  RU: "ru", SE: "sv", DK: "da", NO: "no", FI: "fi", CZ: "cs", HU: "hu",
};

const LocaleContext = createContext<LocaleContextType>({
  language: "en", currency: "USD",
  setLanguage: () => {}, setCurrency: () => {},
  t: (key) => key, formatPrice: (usd) => `$${usd}`,
});

// ─── TRANSLATIONS ───────────────────────────────────────────────────────────

type TranslationMap = Record<string, string>;

const BASE: TranslationMap = {
  "nav.home": "Home", "nav.destinations": "Destinations", "nav.packages": "Packages",
  "nav.map": "Map", "nav.custom": "Custom Trip", "nav.about": "About",
  "nav.blog": "Blog", "nav.gallery": "Gallery", "nav.contact": "Contact",
  "nav.signIn": "Sign In", "nav.signOut": "Sign Out", "nav.admin": "Admin",
  "nav.myBookings": "My Bookings",
  "hero.subtitle": "Discover the wild beauty",
  "hero.title1": "Explore the Heart of", "hero.title2": "Tanzania",
  "hero.desc": "From the endless Serengeti plains to the pristine beaches of Zanzibar, experience unforgettable safari adventures and cultural journeys.",
  "hero.cta1": "Explore Packages", "hero.cta2": "Build Custom Trip",
  "hero.stat.travelers": "Happy Travelers", "hero.stat.years": "Years Experience",
  "hero.stat.countries": "Countries Served", "hero.stat.rating": "Average Rating",
  "dest.label": "Explore Tanzania", "dest.title": "Top Destinations", "dest.viewAll": "View All Destinations",
  "pkg.label": "Our Adventures", "pkg.title": "Popular Packages", "pkg.viewAll": "All Packages",
  "pkg.viewDetails": "View Details", "pkg.days": "days", "pkg.max": "Max",
  "test.label": "Traveler Stories", "test.title": "What Our Guests Say",
  "news.title": "Stay Updated", "news.desc": "Get the latest travel tips, exclusive deals, and Tanzania adventure guides.",
  "news.placeholder": "Enter your email", "news.cta": "Subscribe",
  "footer.tagline": "Crafting unforgettable safari adventures in Tanzania since 2010.",
  "footer.quickLinks": "Quick Links", "footer.adventures": "Adventures",
  "footer.contact": "Contact", "footer.rights": "All rights reserved.",
  "packages.title": "Tour Packages", "packages.subtitle": "Choose from curated safari experiences or build your own custom trip.",
  "packages.label": "Adventures", "packages.all": "All", "packages.easy": "Easy",
  "packages.moderate": "Moderate", "packages.challenging": "Challenging",
  "packages.included": "Included:", "packages.bookNow": "Book Now",
  "packages.customCta": "Can't find the perfect trip?", "packages.buildCustom": "Build a Custom Package",
  "perPerson": "/person", "whatsapp.tooltip": "Chat with us on WhatsApp",
};

const translations: Record<Language, TranslationMap> = {
  en: { ...BASE },
  de: {
    "nav.home": "Startseite", "nav.destinations": "Reiseziele", "nav.packages": "Pakete",
    "nav.map": "Karte", "nav.custom": "Individuelle Reise", "nav.about": "Über uns",
    "nav.blog": "Blog", "nav.gallery": "Galerie", "nav.contact": "Kontakt",
    "nav.signIn": "Anmelden", "nav.signOut": "Abmelden", "nav.admin": "Admin",
    "nav.myBookings": "Meine Buchungen",
    "hero.subtitle": "Entdecke die wilde Schönheit",
    "hero.title1": "Entdecke das Herz von", "hero.title2": "Tansania",
    "hero.desc": "Von den endlosen Serengeti-Ebenen bis zu den unberührten Stränden von Sansibar — erlebe unvergessliche Safari-Abenteuer.",
    "hero.cta1": "Pakete entdecken", "hero.cta2": "Individuelle Reise",
    "hero.stat.travelers": "Glückliche Reisende", "hero.stat.years": "Jahre Erfahrung",
    "hero.stat.countries": "Herkunftsländer", "hero.stat.rating": "Ø Bewertung",
    "dest.label": "Tansania entdecken", "dest.title": "Top-Reiseziele", "dest.viewAll": "Alle Reiseziele",
    "pkg.label": "Unsere Abenteuer", "pkg.title": "Beliebte Pakete", "pkg.viewAll": "Alle Pakete",
    "pkg.viewDetails": "Details ansehen", "pkg.days": "Tage", "pkg.max": "Max",
    "test.label": "Reiseberichte", "test.title": "Was unsere Gäste sagen",
    "news.title": "Bleib informiert", "news.desc": "Erhalte die neuesten Reisetipps, exklusive Angebote und Tansania-Abenteuer-Guides.",
    "news.placeholder": "Deine E-Mail-Adresse", "news.cta": "Abonnieren",
    "footer.tagline": "Unvergessliche Safari-Abenteuer in Tansania seit 2010.",
    "footer.quickLinks": "Schnellzugriff", "footer.adventures": "Abenteuer",
    "footer.contact": "Kontakt", "footer.rights": "Alle Rechte vorbehalten.",
    "packages.title": "Reisepakete", "packages.subtitle": "Wähle aus kuratierten Safari-Erlebnissen.",
    "packages.label": "Abenteuer", "packages.all": "Alle", "packages.easy": "Einfach",
    "packages.moderate": "Mittel", "packages.challenging": "Anspruchsvoll",
    "packages.included": "Inklusive:", "packages.bookNow": "Jetzt buchen",
    "packages.customCta": "Nicht das Richtige?", "packages.buildCustom": "Individuelles Paket erstellen",
    "perPerson": "/Person", "whatsapp.tooltip": "Chatte mit uns auf WhatsApp",
  },
  fr: {
    "nav.home": "Accueil", "nav.destinations": "Destinations", "nav.packages": "Forfaits",
    "nav.map": "Carte", "nav.custom": "Voyage sur mesure", "nav.about": "À propos",
    "nav.blog": "Blog", "nav.gallery": "Galerie", "nav.contact": "Contact",
    "nav.signIn": "Se connecter", "nav.signOut": "Se déconnecter", "nav.admin": "Admin",
    "nav.myBookings": "Mes réservations",
    "hero.subtitle": "Découvrez la beauté sauvage",
    "hero.title1": "Explorez le cœur de la", "hero.title2": "Tanzanie",
    "hero.desc": "Des plaines infinies du Serengeti aux plages immaculées de Zanzibar, vivez des aventures safari inoubliables.",
    "hero.cta1": "Explorer les forfaits", "hero.cta2": "Voyage sur mesure",
    "hero.stat.travelers": "Voyageurs heureux", "hero.stat.years": "Ans d'expérience",
    "hero.stat.countries": "Pays servis", "hero.stat.rating": "Note moyenne",
    "dest.label": "Explorer la Tanzanie", "dest.title": "Destinations populaires", "dest.viewAll": "Toutes les destinations",
    "pkg.label": "Nos aventures", "pkg.title": "Forfaits populaires", "pkg.viewAll": "Tous les forfaits",
    "pkg.viewDetails": "Voir les détails", "pkg.days": "jours", "pkg.max": "Max",
    "test.label": "Témoignages", "test.title": "Ce que disent nos voyageurs",
    "news.title": "Restez informé", "news.desc": "Recevez les derniers conseils de voyage et offres exclusives.",
    "news.placeholder": "Votre adresse e-mail", "news.cta": "S'abonner",
    "footer.tagline": "Des aventures safari inoubliables en Tanzanie depuis 2010.",
    "footer.quickLinks": "Liens rapides", "footer.adventures": "Aventures",
    "footer.contact": "Contact", "footer.rights": "Tous droits réservés.",
    "packages.title": "Forfaits", "packages.subtitle": "Choisissez parmi nos safaris ou créez votre voyage.",
    "packages.label": "Aventures", "packages.all": "Tous", "packages.easy": "Facile",
    "packages.moderate": "Modéré", "packages.challenging": "Difficile",
    "packages.included": "Inclus :", "packages.bookNow": "Réserver",
    "packages.customCta": "Pas trouvé le voyage idéal ?", "packages.buildCustom": "Forfait personnalisé",
    "perPerson": "/personne", "whatsapp.tooltip": "Chattez avec nous sur WhatsApp",
  },
  sw: {
    "nav.home": "Nyumbani", "nav.destinations": "Maeneo", "nav.packages": "Vifurushi",
    "nav.map": "Ramani", "nav.custom": "Safari ya Kibinafsi", "nav.about": "Kuhusu",
    "nav.blog": "Blogu", "nav.gallery": "Picha", "nav.contact": "Wasiliana",
    "nav.signIn": "Ingia", "nav.signOut": "Ondoka", "nav.admin": "Msimamizi",
    "nav.myBookings": "Nafasi Zangu",
    "hero.subtitle": "Gundua uzuri wa porini",
    "hero.title1": "Chunguza Moyo wa", "hero.title2": "Tanzania",
    "hero.desc": "Kutoka tambarare za Serengeti hadi fukwe za Zanzibar, furahia safari za kusisimua.",
    "hero.cta1": "Tazama Vifurushi", "hero.cta2": "Safari ya Kibinafsi",
    "hero.stat.travelers": "Wasafiri Wenye Furaha", "hero.stat.years": "Miaka ya Uzoefu",
    "hero.stat.countries": "Nchi Zinazohudumwa", "hero.stat.rating": "Ukadiriaji wa Wastani",
    "dest.label": "Chunguza Tanzania", "dest.title": "Maeneo Bora", "dest.viewAll": "Maeneo Yote",
    "pkg.label": "Safari Zetu", "pkg.title": "Vifurushi Maarufu", "pkg.viewAll": "Vifurushi Vyote",
    "pkg.viewDetails": "Maelezo", "pkg.days": "siku", "pkg.max": "Max",
    "test.label": "Hadithi za Wasafiri", "test.title": "Wageni Wetu Wanasemaje",
    "news.title": "Pata Habari", "news.desc": "Pata vidokezo vya kusafiri na ofa za kipekee.",
    "news.placeholder": "Barua pepe yako", "news.cta": "Jiandikishe",
    "footer.tagline": "Tunaandaa safari za kusisimua Tanzania tangu 2010.",
    "footer.quickLinks": "Viungo vya Haraka", "footer.adventures": "Safari",
    "footer.contact": "Wasiliana", "footer.rights": "Haki zote zimehifadhiwa.",
    "packages.title": "Vifurushi vya Safari", "packages.subtitle": "Chagua vifurushi au unda safari yako.",
    "packages.label": "Safari", "packages.all": "Zote", "packages.easy": "Rahisi",
    "packages.moderate": "Wastani", "packages.challenging": "Changamoto",
    "packages.included": "Inajumuisha:", "packages.bookNow": "Hifadhi Sasa",
    "packages.customCta": "Hukupata safari?", "packages.buildCustom": "Unda Safari Yako",
    "perPerson": "/mtu", "whatsapp.tooltip": "Zungumza nasi kwenye WhatsApp",
  },
  es: {
    "nav.home": "Inicio", "nav.destinations": "Destinos", "nav.packages": "Paquetes",
    "nav.map": "Mapa", "nav.custom": "Viaje a Medida", "nav.about": "Nosotros",
    "nav.blog": "Blog", "nav.gallery": "Galería", "nav.contact": "Contacto",
    "nav.signIn": "Iniciar Sesión", "nav.signOut": "Cerrar Sesión", "nav.admin": "Admin",
    "nav.myBookings": "Mis Reservas",
    "hero.subtitle": "Descubre la belleza salvaje",
    "hero.title1": "Explora el Corazón de", "hero.title2": "Tanzania",
    "hero.desc": "Desde las llanuras del Serengeti hasta las playas de Zanzíbar, vive aventuras de safari inolvidables.",
    "hero.cta1": "Explorar Paquetes", "hero.cta2": "Viaje Personalizado",
    "hero.stat.travelers": "Viajeros Felices", "hero.stat.years": "Años de Experiencia",
    "hero.stat.countries": "Países Atendidos", "hero.stat.rating": "Valoración Media",
    "dest.label": "Explorar Tanzania", "dest.title": "Destinos Principales", "dest.viewAll": "Ver Todos",
    "pkg.label": "Nuestras Aventuras", "pkg.title": "Paquetes Populares", "pkg.viewAll": "Todos",
    "pkg.viewDetails": "Ver Detalles", "pkg.days": "días", "pkg.max": "Máx",
    "test.label": "Historias de Viajeros", "test.title": "Lo Que Dicen Nuestros Huéspedes",
    "news.title": "Mantente Informado", "news.desc": "Recibe consejos de viaje y ofertas exclusivas.",
    "news.placeholder": "Tu correo electrónico", "news.cta": "Suscribirse",
    "footer.tagline": "Aventuras de safari en Tanzania desde 2010.",
    "footer.quickLinks": "Enlaces Rápidos", "footer.adventures": "Aventuras",
    "footer.contact": "Contacto", "footer.rights": "Todos los derechos reservados.",
    "packages.title": "Paquetes de Tour", "packages.subtitle": "Elige o crea tu propio viaje.",
    "packages.label": "Aventuras", "packages.all": "Todos", "packages.easy": "Fácil",
    "packages.moderate": "Moderado", "packages.challenging": "Desafiante",
    "packages.included": "Incluido:", "packages.bookNow": "Reservar Ahora",
    "packages.customCta": "¿No encuentras el viaje perfecto?", "packages.buildCustom": "Paquete Personalizado",
    "perPerson": "/persona", "whatsapp.tooltip": "Chatea con nosotros en WhatsApp",
  },
  it: {
    "nav.home": "Home", "nav.destinations": "Destinazioni", "nav.packages": "Pacchetti",
    "nav.map": "Mappa", "nav.custom": "Viaggio Su Misura", "nav.about": "Chi Siamo",
    "nav.blog": "Blog", "nav.gallery": "Galleria", "nav.contact": "Contatti",
    "nav.signIn": "Accedi", "nav.signOut": "Esci", "nav.admin": "Admin",
    "nav.myBookings": "Le Mie Prenotazioni",
    "hero.subtitle": "Scopri la bellezza selvaggia",
    "hero.title1": "Esplora il Cuore della", "hero.title2": "Tanzania",
    "hero.desc": "Dalle pianure del Serengeti alle spiagge di Zanzibar, vivi avventure safari indimenticabili.",
    "hero.cta1": "Esplora Pacchetti", "hero.cta2": "Viaggio Personalizzato",
    "hero.stat.travelers": "Viaggiatori Felici", "hero.stat.years": "Anni di Esperienza",
    "hero.stat.countries": "Paesi Serviti", "hero.stat.rating": "Valutazione Media",
    "dest.label": "Esplora la Tanzania", "dest.title": "Destinazioni Principali", "dest.viewAll": "Tutte le Destinazioni",
    "pkg.label": "Le Nostre Avventure", "pkg.title": "Pacchetti Popolari", "pkg.viewAll": "Tutti i Pacchetti",
    "pkg.viewDetails": "Vedi Dettagli", "pkg.days": "giorni", "pkg.max": "Max",
    "test.label": "Storie dei Viaggiatori", "test.title": "Cosa Dicono i Nostri Ospiti",
    "news.title": "Rimani Aggiornato", "news.desc": "Ricevi consigli di viaggio e offerte esclusive.",
    "news.placeholder": "La tua email", "news.cta": "Iscriviti",
    "footer.tagline": "Avventure safari in Tanzania dal 2010.",
    "footer.quickLinks": "Link Rapidi", "footer.adventures": "Avventure",
    "footer.contact": "Contatti", "footer.rights": "Tutti i diritti riservati.",
    "packages.title": "Pacchetti Tour", "packages.subtitle": "Scegli o crea il tuo viaggio.",
    "packages.label": "Avventure", "packages.all": "Tutti", "packages.easy": "Facile",
    "packages.moderate": "Moderato", "packages.challenging": "Impegnativo",
    "packages.included": "Incluso:", "packages.bookNow": "Prenota Ora",
    "packages.customCta": "Non trovi il viaggio perfetto?", "packages.buildCustom": "Crea Pacchetto",
    "perPerson": "/persona", "whatsapp.tooltip": "Chatta con noi su WhatsApp",
  },
  nl: {
    "nav.home": "Home", "nav.destinations": "Bestemmingen", "nav.packages": "Pakketten",
    "nav.map": "Kaart", "nav.custom": "Op Maat", "nav.about": "Over Ons",
    "nav.blog": "Blog", "nav.gallery": "Galerij", "nav.contact": "Contact",
    "nav.signIn": "Inloggen", "nav.signOut": "Uitloggen", "nav.admin": "Admin",
    "nav.myBookings": "Mijn Boekingen",
    "hero.subtitle": "Ontdek de wilde schoonheid",
    "hero.title1": "Verken het Hart van", "hero.title2": "Tanzania",
    "hero.desc": "Van de Serengeti-vlaktes tot de stranden van Zanzibar, beleef onvergetelijke safariavonturen.",
    "hero.cta1": "Pakketten Bekijken", "hero.cta2": "Maatwerkreis",
    "hero.stat.travelers": "Blije Reizigers", "hero.stat.years": "Jaar Ervaring",
    "hero.stat.countries": "Landen Bediend", "hero.stat.rating": "Gemiddelde Score",
    "dest.label": "Tanzania Verkennen", "dest.title": "Top Bestemmingen", "dest.viewAll": "Alle Bestemmingen",
    "pkg.label": "Onze Avonturen", "pkg.title": "Populaire Pakketten", "pkg.viewAll": "Alle Pakketten",
    "pkg.viewDetails": "Details", "pkg.days": "dagen", "pkg.max": "Max",
    "test.label": "Reisverhalen", "test.title": "Wat Onze Gasten Zeggen",
    "news.title": "Blijf Op De Hoogte", "news.desc": "Ontvang reistips en exclusieve deals.",
    "news.placeholder": "Jouw e-mailadres", "news.cta": "Abonneren",
    "footer.tagline": "Onvergetelijke safariavonturen in Tanzania sinds 2010.",
    "footer.quickLinks": "Snelle Links", "footer.adventures": "Avonturen",
    "footer.contact": "Contact", "footer.rights": "Alle rechten voorbehouden.",
    "packages.title": "Tourpakketten", "packages.subtitle": "Kies of maak je eigen reis.",
    "packages.label": "Avonturen", "packages.all": "Alle", "packages.easy": "Gemakkelijk",
    "packages.moderate": "Gemiddeld", "packages.challenging": "Uitdagend",
    "packages.included": "Inbegrepen:", "packages.bookNow": "Nu Boeken",
    "packages.customCta": "Niet de perfecte reis?", "packages.buildCustom": "Maatwerk Pakket",
    "perPerson": "/persoon", "whatsapp.tooltip": "Chat met ons op WhatsApp",
  },
  pt: {
    "nav.home": "Início", "nav.destinations": "Destinos", "nav.packages": "Pacotes",
    "nav.map": "Mapa", "nav.custom": "Viagem Personalizada", "nav.about": "Sobre Nós",
    "nav.blog": "Blog", "nav.gallery": "Galeria", "nav.contact": "Contato",
    "nav.signIn": "Entrar", "nav.signOut": "Sair", "nav.admin": "Admin",
    "nav.myBookings": "Minhas Reservas",
    "hero.subtitle": "Descubra a beleza selvagem",
    "hero.title1": "Explore o Coração da", "hero.title2": "Tanzânia",
    "hero.desc": "Das planícies do Serengeti às praias de Zanzibar, viva aventuras de safari inesquecíveis.",
    "hero.cta1": "Explorar Pacotes", "hero.cta2": "Viagem Personalizada",
    "hero.stat.travelers": "Viajantes Felizes", "hero.stat.years": "Anos de Experiência",
    "hero.stat.countries": "Países Atendidos", "hero.stat.rating": "Avaliação Média",
    "dest.label": "Explorar Tanzânia", "dest.title": "Principais Destinos", "dest.viewAll": "Ver Todos",
    "pkg.label": "Nossas Aventuras", "pkg.title": "Pacotes Populares", "pkg.viewAll": "Todos",
    "pkg.viewDetails": "Ver Detalhes", "pkg.days": "dias", "pkg.max": "Máx",
    "test.label": "Histórias de Viajantes", "test.title": "O Que Nossos Hóspedes Dizem",
    "news.title": "Fique Atualizado", "news.desc": "Receba dicas de viagem e ofertas exclusivas.",
    "news.placeholder": "Seu e-mail", "news.cta": "Assinar",
    "footer.tagline": "Aventuras de safari na Tanzânia desde 2010.",
    "footer.quickLinks": "Links Rápidos", "footer.adventures": "Aventuras",
    "footer.contact": "Contato", "footer.rights": "Todos os direitos reservados.",
    "packages.title": "Pacotes de Tour", "packages.subtitle": "Escolha ou crie sua própria viagem.",
    "packages.label": "Aventuras", "packages.all": "Todos", "packages.easy": "Fácil",
    "packages.moderate": "Moderado", "packages.challenging": "Desafiador",
    "packages.included": "Incluído:", "packages.bookNow": "Reservar Agora",
    "packages.customCta": "Não encontrou a viagem perfeita?", "packages.buildCustom": "Pacote Personalizado",
    "perPerson": "/pessoa", "whatsapp.tooltip": "Converse conosco no WhatsApp",
  },
  pl: {
    "nav.home": "Strona Główna", "nav.destinations": "Destynacje", "nav.packages": "Pakiety",
    "nav.map": "Mapa", "nav.custom": "Wycieczka Na Miarę", "nav.about": "O Nas",
    "nav.blog": "Blog", "nav.gallery": "Galeria", "nav.contact": "Kontakt",
    "nav.signIn": "Zaloguj się", "nav.signOut": "Wyloguj się", "nav.admin": "Admin",
    "nav.myBookings": "Moje Rezerwacje",
    "hero.subtitle": "Odkryj dziką piękność",
    "hero.title1": "Odkryj Serce", "hero.title2": "Tanzanii",
    "hero.desc": "Od równin Serengeti po plaże Zanzibaru, przeżyj niezapomniane przygody safari.",
    "hero.cta1": "Przeglądaj Pakiety", "hero.cta2": "Wycieczka Na Miarę",
    "hero.stat.travelers": "Zadowolonych Podróżnych", "hero.stat.years": "Lat Doświadczenia",
    "hero.stat.countries": "Obsługiwanych Krajów", "hero.stat.rating": "Średnia Ocena",
    "dest.label": "Odkryj Tanzanię", "dest.title": "Najlepsze Destynacje", "dest.viewAll": "Wszystkie",
    "pkg.label": "Nasze Przygody", "pkg.title": "Popularne Pakiety", "pkg.viewAll": "Wszystkie Pakiety",
    "pkg.viewDetails": "Szczegóły", "pkg.days": "dni", "pkg.max": "Maks",
    "test.label": "Historie Podróżników", "test.title": "Co Mówią Nasi Goście",
    "news.title": "Bądź Na Bieżąco", "news.desc": "Otrzymuj porady podróżnicze i ekskluzywne oferty.",
    "news.placeholder": "Twój adres e-mail", "news.cta": "Subskrybuj",
    "footer.tagline": "Niezapomniane przygody safari w Tanzanii od 2010 roku.",
    "footer.quickLinks": "Szybkie Linki", "footer.adventures": "Przygody",
    "footer.contact": "Kontakt", "footer.rights": "Wszelkie prawa zastrzeżone.",
    "packages.title": "Pakiety Wycieczek", "packages.subtitle": "Wybierz lub stwórz własną podróż.",
    "packages.label": "Przygody", "packages.all": "Wszystkie", "packages.easy": "Łatwy",
    "packages.moderate": "Średni", "packages.challenging": "Wymagający",
    "packages.included": "Zawiera:", "packages.bookNow": "Zarezerwuj",
    "packages.customCta": "Nie znalazłeś idealnej?", "packages.buildCustom": "Własny Pakiet",
    "perPerson": "/osoba", "whatsapp.tooltip": "Napisz do nas na WhatsApp",
  },
  zh: {
    "nav.home": "首页", "nav.destinations": "目的地", "nav.packages": "套餐",
    "nav.map": "地图", "nav.custom": "定制旅行", "nav.about": "关于我们",
    "nav.blog": "博客", "nav.gallery": "相册", "nav.contact": "联系我们",
    "nav.signIn": "登录", "nav.signOut": "退出", "nav.admin": "管理",
    "nav.myBookings": "我的预订",
    "hero.subtitle": "发现野性之美",
    "hero.title1": "探索", "hero.title2": "坦桑尼亚",
    "hero.desc": "从塞伦盖蒂草原到桑给巴尔海滩，体验令人难忘的野生动物园冒险。",
    "hero.cta1": "浏览套餐", "hero.cta2": "定制旅行",
    "hero.stat.travelers": "满意旅客", "hero.stat.years": "年经验",
    "hero.stat.countries": "服务国家", "hero.stat.rating": "平均评分",
    "dest.label": "探索坦桑尼亚", "dest.title": "热门目的地", "dest.viewAll": "查看全部",
    "pkg.label": "我们的冒险", "pkg.title": "热门套餐", "pkg.viewAll": "所有套餐",
    "pkg.viewDetails": "查看详情", "pkg.days": "天", "pkg.max": "最多",
    "test.label": "旅行故事", "test.title": "客人评价",
    "news.title": "保持更新", "news.desc": "获取最新旅行提示和独家优惠。",
    "news.placeholder": "输入您的邮箱", "news.cta": "订阅",
    "footer.tagline": "自2010年以来为您打造难忘的坦桑尼亚野生动物园冒险。",
    "footer.quickLinks": "快速链接", "footer.adventures": "冒险",
    "footer.contact": "联系", "footer.rights": "版权所有。",
    "packages.title": "旅游套餐", "packages.subtitle": "从精选体验中选择或打造专属旅程。",
    "packages.label": "冒险", "packages.all": "全部", "packages.easy": "简单",
    "packages.moderate": "中等", "packages.challenging": "挑战",
    "packages.included": "包含：", "packages.bookNow": "立即预订",
    "packages.customCta": "没找到完美旅程？", "packages.buildCustom": "定制套餐",
    "perPerson": "/人", "whatsapp.tooltip": "在WhatsApp上联系我们",
  },
  ja: {
    "nav.home": "ホーム", "nav.destinations": "目的地", "nav.packages": "パッケージ",
    "nav.map": "地図", "nav.custom": "カスタムツアー", "nav.about": "私たちについて",
    "nav.blog": "ブログ", "nav.gallery": "ギャラリー", "nav.contact": "お問い合わせ",
    "nav.signIn": "サインイン", "nav.signOut": "サインアウト", "nav.admin": "管理者",
    "nav.myBookings": "マイ予約",
    "hero.subtitle": "野性の美しさを発見する",
    "hero.title1": "タンザニアの", "hero.title2": "心を探る",
    "hero.desc": "セレンゲティからザンジバルまで、忘れられないサファリ体験をお届けします。",
    "hero.cta1": "パッケージを見る", "hero.cta2": "カスタムツアー",
    "hero.stat.travelers": "満足なお客様", "hero.stat.years": "年の経験",
    "hero.stat.countries": "対応国数", "hero.stat.rating": "平均評価",
    "dest.label": "タンザニアを探る", "dest.title": "人気の目的地", "dest.viewAll": "すべて見る",
    "pkg.label": "アドベンチャー", "pkg.title": "人気パッケージ", "pkg.viewAll": "すべて",
    "pkg.viewDetails": "詳細を見る", "pkg.days": "日間", "pkg.max": "最大",
    "test.label": "旅行者の声", "test.title": "お客様のレビュー",
    "news.title": "最新情報", "news.desc": "旅行情報や限定オファーをお届けします。",
    "news.placeholder": "メールアドレス", "news.cta": "登録する",
    "footer.tagline": "2010年からタンザニアで忘れられないサファリを提供。",
    "footer.quickLinks": "クイックリンク", "footer.adventures": "アドベンチャー",
    "footer.contact": "お問い合わせ", "footer.rights": "全著作権所有。",
    "packages.title": "ツアーパッケージ", "packages.subtitle": "厳選されたサファリかオリジナルツアー。",
    "packages.label": "アドベンチャー", "packages.all": "すべて", "packages.easy": "初級",
    "packages.moderate": "中級", "packages.challenging": "上級",
    "packages.included": "含まれるもの：", "packages.bookNow": "今すぐ予約",
    "packages.customCta": "ぴったりの旅が見つかりませんか？", "packages.buildCustom": "カスタムパッケージ",
    "perPerson": "/人", "whatsapp.tooltip": "WhatsAppでお問い合わせ",
  },
  ko: {
    "nav.home": "홈", "nav.destinations": "목적지", "nav.packages": "패키지",
    "nav.map": "지도", "nav.custom": "맞춤 여행", "nav.about": "소개",
    "nav.blog": "블로그", "nav.gallery": "갤러리", "nav.contact": "연락처",
    "nav.signIn": "로그인", "nav.signOut": "로그아웃", "nav.admin": "관리자",
    "nav.myBookings": "내 예약",
    "hero.subtitle": "야생의 아름다움을 발견하세요",
    "hero.title1": "탄자니아의", "hero.title2": "심장을 탐험하다",
    "hero.desc": "세렝게티 평원부터 잔지바르 해변까지, 잊을 수 없는 사파리 모험을 경험하세요.",
    "hero.cta1": "패키지 탐색", "hero.cta2": "맞춤 여행",
    "hero.stat.travelers": "만족한 여행객", "hero.stat.years": "년 경험",
    "hero.stat.countries": "서비스 국가", "hero.stat.rating": "평균 평점",
    "dest.label": "탄자니아 탐험", "dest.title": "인기 목적지", "dest.viewAll": "모두 보기",
    "pkg.label": "어드벤처", "pkg.title": "인기 패키지", "pkg.viewAll": "모두",
    "pkg.viewDetails": "자세히 보기", "pkg.days": "일", "pkg.max": "최대",
    "test.label": "여행자 이야기", "test.title": "고객 후기",
    "news.title": "최신 정보", "news.desc": "여행 팁과 특가 혜택을 받아보세요.",
    "news.placeholder": "이메일 주소", "news.cta": "구독하기",
    "footer.tagline": "2010년부터 탄자니아에서 잊을 수 없는 사파리를 제공합니다.",
    "footer.quickLinks": "빠른 링크", "footer.adventures": "어드벤처",
    "footer.contact": "연락처", "footer.rights": "모든 권리 보유.",
    "packages.title": "투어 패키지", "packages.subtitle": "선별된 사파리 또는 맞춤 여행을 만드세요.",
    "packages.label": "어드벤처", "packages.all": "전체", "packages.easy": "쉬움",
    "packages.moderate": "보통", "packages.challenging": "어려움",
    "packages.included": "포함:", "packages.bookNow": "지금 예약",
    "packages.customCta": "완벽한 여행이 없나요?", "packages.buildCustom": "맞춤 패키지",
    "perPerson": "/인", "whatsapp.tooltip": "WhatsApp으로 문의하기",
  },
  ar: {
    "nav.home": "الرئيسية", "nav.destinations": "الوجهات", "nav.packages": "الباقات",
    "nav.map": "الخريطة", "nav.custom": "رحلة مخصصة", "nav.about": "من نحن",
    "nav.blog": "المدونة", "nav.gallery": "المعرض", "nav.contact": "اتصل بنا",
    "nav.signIn": "تسجيل الدخول", "nav.signOut": "تسجيل الخروج", "nav.admin": "الإدارة",
    "nav.myBookings": "حجوزاتي",
    "hero.subtitle": "اكتشف الجمال البري",
    "hero.title1": "استكشف قلب", "hero.title2": "تنزانيا",
    "hero.desc": "من سهول سيرنغيتي إلى شواطئ زنجبار، عش مغامرات سفاري لا تُنسى.",
    "hero.cta1": "استكشف الباقات", "hero.cta2": "رحلة مخصصة",
    "hero.stat.travelers": "مسافر سعيد", "hero.stat.years": "سنوات خبرة",
    "hero.stat.countries": "دولة نخدمها", "hero.stat.rating": "متوسط التقييم",
    "dest.label": "استكشف تنزانيا", "dest.title": "أبرز الوجهات", "dest.viewAll": "كل الوجهات",
    "pkg.label": "مغامراتنا", "pkg.title": "الباقات الشعبية", "pkg.viewAll": "كل الباقات",
    "pkg.viewDetails": "التفاصيل", "pkg.days": "أيام", "pkg.max": "الحد الأقصى",
    "test.label": "قصص المسافرين", "test.title": "ماذا يقول ضيوفنا",
    "news.title": "ابق على اطلاع", "news.desc": "احصل على نصائح السفر والعروض الحصرية.",
    "news.placeholder": "بريدك الإلكتروني", "news.cta": "اشتراك",
    "footer.tagline": "مغامرات سفاري لا تُنسى في تنزانيا منذ 2010.",
    "footer.quickLinks": "روابط سريعة", "footer.adventures": "المغامرات",
    "footer.contact": "اتصل بنا", "footer.rights": "جميع الحقوق محفوظة.",
    "packages.title": "باقات الجولات", "packages.subtitle": "اختر أو ابنِ رحلتك الخاصة.",
    "packages.label": "المغامرات", "packages.all": "الكل", "packages.easy": "سهل",
    "packages.moderate": "متوسط", "packages.challenging": "متحدٍّ",
    "packages.included": "يشمل:", "packages.bookNow": "احجز الآن",
    "packages.customCta": "لم تجد الرحلة المثالية؟", "packages.buildCustom": "باقة مخصصة",
    "perPerson": "/شخص", "whatsapp.tooltip": "تحدث معنا على واتساب",
  },
  ru: {
    "nav.home": "Главная", "nav.destinations": "Направления", "nav.packages": "Пакеты",
    "nav.map": "Карта", "nav.custom": "Индивидуальный тур", "nav.about": "О нас",
    "nav.blog": "Блог", "nav.gallery": "Галерея", "nav.contact": "Контакты",
    "nav.signIn": "Войти", "nav.signOut": "Выйти", "nav.admin": "Администратор",
    "nav.myBookings": "Мои бронирования",
    "hero.subtitle": "Откройте дикую красоту",
    "hero.title1": "Исследуйте сердце", "hero.title2": "Танзании",
    "hero.desc": "От равнин Серенгети до пляжей Занзибара — незабываемые сафари-приключения.",
    "hero.cta1": "Просмотр пакетов", "hero.cta2": "Индивидуальный тур",
    "hero.stat.travelers": "Довольных гостей", "hero.stat.years": "Лет опыта",
    "hero.stat.countries": "Стран обслуживания", "hero.stat.rating": "Средняя оценка",
    "dest.label": "Исследуйте Танзанию", "dest.title": "Топ направления", "dest.viewAll": "Все направления",
    "pkg.label": "Наши приключения", "pkg.title": "Популярные пакеты", "pkg.viewAll": "Все пакеты",
    "pkg.viewDetails": "Подробнее", "pkg.days": "дней", "pkg.max": "Макс",
    "test.label": "Истории путешественников", "test.title": "Отзывы наших гостей",
    "news.title": "Будьте в курсе", "news.desc": "Советы по путешествиям и эксклюзивные предложения.",
    "news.placeholder": "Введите ваш email", "news.cta": "Подписаться",
    "footer.tagline": "Незабываемые сафари в Танзании с 2010 года.",
    "footer.quickLinks": "Быстрые ссылки", "footer.adventures": "Приключения",
    "footer.contact": "Контакты", "footer.rights": "Все права защищены.",
    "packages.title": "Туристические пакеты", "packages.subtitle": "Выберите или создайте свой тур.",
    "packages.label": "Приключения", "packages.all": "Все", "packages.easy": "Лёгкий",
    "packages.moderate": "Средний", "packages.challenging": "Сложный",
    "packages.included": "Включено:", "packages.bookNow": "Забронировать",
    "packages.customCta": "Не нашли идеальный тур?", "packages.buildCustom": "Индивидуальный пакет",
    "perPerson": "/человек", "whatsapp.tooltip": "Напишите нам в WhatsApp",
  },
  sv: {
    "nav.home": "Hem", "nav.destinations": "Destinationer", "nav.packages": "Paket",
    "nav.map": "Karta", "nav.custom": "Skräddarsydd Resa", "nav.about": "Om Oss",
    "nav.blog": "Blogg", "nav.gallery": "Galleri", "nav.contact": "Kontakt",
    "nav.signIn": "Logga In", "nav.signOut": "Logga Ut", "nav.admin": "Admin",
    "nav.myBookings": "Mina Bokningar",
    "hero.subtitle": "Upptäck den vilda skönheten",
    "hero.title1": "Utforska Hjärtat av", "hero.title2": "Tanzania",
    "hero.desc": "Från Serengettis slätter till Zanzibars stränder — oförglömliga safariäventyr.",
    "hero.cta1": "Utforska Paket", "hero.cta2": "Skräddarsydd Resa",
    "hero.stat.travelers": "Nöjda Resenärer", "hero.stat.years": "Års Erfarenhet",
    "hero.stat.countries": "Länder Betjänade", "hero.stat.rating": "Genomsnittligt Betyg",
    "dest.label": "Utforska Tanzania", "dest.title": "Topp Destinationer", "dest.viewAll": "Alla",
    "pkg.label": "Våra Äventyr", "pkg.title": "Populära Paket", "pkg.viewAll": "Alla Paket",
    "pkg.viewDetails": "Se Detaljer", "pkg.days": "dagar", "pkg.max": "Max",
    "test.label": "Resenärers Berättelser", "test.title": "Vad Våra Gäster Säger",
    "news.title": "Håll Dig Uppdaterad", "news.desc": "Resetips och exklusiva erbjudanden.",
    "news.placeholder": "Din e-post", "news.cta": "Prenumerera",
    "footer.tagline": "Oförglömliga safariäventyr i Tanzania sedan 2010.",
    "footer.quickLinks": "Snabblänkar", "footer.adventures": "Äventyr",
    "footer.contact": "Kontakt", "footer.rights": "Alla rättigheter förbehållna.",
    "packages.title": "Turpaket", "packages.subtitle": "Välj eller skapa din resa.",
    "packages.label": "Äventyr", "packages.all": "Alla", "packages.easy": "Lätt",
    "packages.moderate": "Måttlig", "packages.challenging": "Utmanande",
    "packages.included": "Inkluderat:", "packages.bookNow": "Boka Nu",
    "packages.customCta": "Hittade du inte rätt?", "packages.buildCustom": "Skräddarsytt Paket",
    "perPerson": "/person", "whatsapp.tooltip": "Chatta med oss på WhatsApp",
  },
  da: {
    "nav.home": "Hjem", "nav.destinations": "Destinationer", "nav.packages": "Pakker",
    "nav.map": "Kort", "nav.custom": "Skræddersyet Rejse", "nav.about": "Om Os",
    "nav.blog": "Blog", "nav.gallery": "Galleri", "nav.contact": "Kontakt",
    "nav.signIn": "Log Ind", "nav.signOut": "Log Ud", "nav.admin": "Admin",
    "nav.myBookings": "Mine Bookinger",
    "hero.subtitle": "Opdag den vilde skønhed",
    "hero.title1": "Udforsk Hjertet af", "hero.title2": "Tanzania",
    "hero.desc": "Fra Serengettis sletter til Zanzibars strande — uforglemmelige safari-eventyr.",
    "hero.cta1": "Udforsk Pakker", "hero.cta2": "Skræddersyet Rejse",
    "hero.stat.travelers": "Glade Rejsende", "hero.stat.years": "Års Erfaring",
    "hero.stat.countries": "Betjente Lande", "hero.stat.rating": "Gennemsnitsvurdering",
    "dest.label": "Udforsk Tanzania", "dest.title": "Top Destinationer", "dest.viewAll": "Alle",
    "pkg.label": "Vores Eventyr", "pkg.title": "Populære Pakker", "pkg.viewAll": "Alle Pakker",
    "pkg.viewDetails": "Se Detaljer", "pkg.days": "dage", "pkg.max": "Maks",
    "test.label": "Rejsendes Historier", "test.title": "Hvad Vores Gæster Siger",
    "news.title": "Hold Dig Opdateret", "news.desc": "Rejsetips og eksklusive tilbud.",
    "news.placeholder": "Din e-mail", "news.cta": "Abonner",
    "footer.tagline": "Uforglemmelige safari-eventyr i Tanzania siden 2010.",
    "footer.quickLinks": "Hurtige Links", "footer.adventures": "Eventyr",
    "footer.contact": "Kontakt", "footer.rights": "Alle rettigheder forbeholdes.",
    "packages.title": "Turpakker", "packages.subtitle": "Vælg eller byg din egen rejse.",
    "packages.label": "Eventyr", "packages.all": "Alle", "packages.easy": "Let",
    "packages.moderate": "Moderat", "packages.challenging": "Udfordrende",
    "packages.included": "Inkluderet:", "packages.bookNow": "Book Nu",
    "packages.customCta": "Fandt du ikke den perfekte?", "packages.buildCustom": "Skræddersyet Pakke",
    "perPerson": "/person", "whatsapp.tooltip": "Chat med os på WhatsApp",
  },
  no: {
    "nav.home": "Hjem", "nav.destinations": "Destinasjoner", "nav.packages": "Pakker",
    "nav.map": "Kart", "nav.custom": "Skreddersydd Reise", "nav.about": "Om Oss",
    "nav.blog": "Blogg", "nav.gallery": "Galleri", "nav.contact": "Kontakt",
    "nav.signIn": "Logg Inn", "nav.signOut": "Logg Ut", "nav.admin": "Admin",
    "nav.myBookings": "Mine Bestillinger",
    "hero.subtitle": "Opplev den ville skjønnheten",
    "hero.title1": "Utforsk Hjertet av", "hero.title2": "Tanzania",
    "hero.desc": "Fra Serengettis sletter til Zanzibars strender — uforglemmelige safariopplevelser.",
    "hero.cta1": "Utforsk Pakker", "hero.cta2": "Skreddersydd Reise",
    "hero.stat.travelers": "Fornøyde Reisende", "hero.stat.years": "Års Erfaring",
    "hero.stat.countries": "Betjente Land", "hero.stat.rating": "Gjennomsnittsvurdering",
    "dest.label": "Utforsk Tanzania", "dest.title": "Topp Destinasjoner", "dest.viewAll": "Alle",
    "pkg.label": "Våre Eventyr", "pkg.title": "Populære Pakker", "pkg.viewAll": "Alle Pakker",
    "pkg.viewDetails": "Se Detaljer", "pkg.days": "dager", "pkg.max": "Maks",
    "test.label": "Reisendes Historier", "test.title": "Hva Gjestene Sier",
    "news.title": "Hold Deg Oppdatert", "news.desc": "Reisetips og eksklusive tilbud.",
    "news.placeholder": "Din e-post", "news.cta": "Abonner",
    "footer.tagline": "Uforglemmelige safariopplevelser i Tanzania siden 2010.",
    "footer.quickLinks": "Hurtiglenker", "footer.adventures": "Eventyr",
    "footer.contact": "Kontakt", "footer.rights": "Alle rettigheter forbeholdt.",
    "packages.title": "Turpakker", "packages.subtitle": "Velg eller bygg din egen reise.",
    "packages.label": "Eventyr", "packages.all": "Alle", "packages.easy": "Lett",
    "packages.moderate": "Moderat", "packages.challenging": "Utfordrende",
    "packages.included": "Inkludert:", "packages.bookNow": "Bestill Nå",
    "packages.customCta": "Fant du ikke den perfekte?", "packages.buildCustom": "Skreddersydd Pakke",
    "perPerson": "/person", "whatsapp.tooltip": "Chat med oss på WhatsApp",
  },
  fi: {
    "nav.home": "Etusivu", "nav.destinations": "Kohteet", "nav.packages": "Paketit",
    "nav.map": "Kartta", "nav.custom": "Räätälöity Matka", "nav.about": "Meistä",
    "nav.blog": "Blogi", "nav.gallery": "Galleria", "nav.contact": "Yhteystiedot",
    "nav.signIn": "Kirjaudu", "nav.signOut": "Kirjaudu Ulos", "nav.admin": "Admin",
    "nav.myBookings": "Omat Varaukset",
    "hero.subtitle": "Löydä villi kauneus",
    "hero.title1": "Tutki Tansanian", "hero.title2": "Sydäntä",
    "hero.desc": "Serengetin tasangoilta Sansibarin rannoille — unohtumattomia safariseikkailuja.",
    "hero.cta1": "Tutustu Paketteihin", "hero.cta2": "Räätälöity Matka",
    "hero.stat.travelers": "Tyytyväistä Matkustajaa", "hero.stat.years": "Vuotta Kokemusta",
    "hero.stat.countries": "Palveltua Maata", "hero.stat.rating": "Keskiarvosana",
    "dest.label": "Tutki Tansaniaa", "dest.title": "Suosituimmat Kohteet", "dest.viewAll": "Kaikki",
    "pkg.label": "Seikkailumme", "pkg.title": "Suositut Paketit", "pkg.viewAll": "Kaikki Paketit",
    "pkg.viewDetails": "Katso Tiedot", "pkg.days": "päivää", "pkg.max": "Maks",
    "test.label": "Matkaajien Tarinoita", "test.title": "Mitä Vieraamme Sanovat",
    "news.title": "Pysy Ajan Tasalla", "news.desc": "Matkavinkit ja eksklusiiviset tarjoukset.",
    "news.placeholder": "Sähköpostiosoitteesi", "news.cta": "Tilaa",
    "footer.tagline": "Unohtumattomia safariseikkailuja Tansaniassa vuodesta 2010.",
    "footer.quickLinks": "Pikalinkit", "footer.adventures": "Seikkailut",
    "footer.contact": "Yhteystiedot", "footer.rights": "Kaikki oikeudet pidätetään.",
    "packages.title": "Kiertomatkapaketit", "packages.subtitle": "Valitse tai luo oma räätälöity matkasi.",
    "packages.label": "Seikkailut", "packages.all": "Kaikki", "packages.easy": "Helppo",
    "packages.moderate": "Kohtalainen", "packages.challenging": "Vaativa",
    "packages.included": "Sisältyy:", "packages.bookNow": "Varaa Nyt",
    "packages.customCta": "Etkö löytänyt täydellistä?", "packages.buildCustom": "Räätälöity Paketti",
    "perPerson": "/henkilö", "whatsapp.tooltip": "Chatta kanssamme WhatsAppissa",
  },
  cs: {
    "nav.home": "Domů", "nav.destinations": "Destinace", "nav.packages": "Balíčky",
    "nav.map": "Mapa", "nav.custom": "Vlastní Výlet", "nav.about": "O Nás",
    "nav.blog": "Blog", "nav.gallery": "Galerie", "nav.contact": "Kontakt",
    "nav.signIn": "Přihlásit Se", "nav.signOut": "Odhlásit Se", "nav.admin": "Admin",
    "nav.myBookings": "Moje Rezervace",
    "hero.subtitle": "Objevte divokou krásu",
    "hero.title1": "Prozkoumejte Srdce", "hero.title2": "Tanzanie",
    "hero.desc": "Od plání Serengeti po pláže Zanzibaru — nezapomenutelná safari dobrodružství.",
    "hero.cta1": "Prozkoumat Balíčky", "hero.cta2": "Vlastní Výlet",
    "hero.stat.travelers": "Spokojených Hostů", "hero.stat.years": "Let Zkušeností",
    "hero.stat.countries": "Obsluhovaných Zemí", "hero.stat.rating": "Průměrné Hodnocení",
    "dest.label": "Prozkoumejte Tanzanii", "dest.title": "Nejlepší Destinace", "dest.viewAll": "Vše",
    "pkg.label": "Naše Dobrodružství", "pkg.title": "Oblíbené Balíčky", "pkg.viewAll": "Vše",
    "pkg.viewDetails": "Detaily", "pkg.days": "dní", "pkg.max": "Max",
    "test.label": "Příběhy Cestovatelů", "test.title": "Co Říkají Naši Hosté",
    "news.title": "Buďte Informováni", "news.desc": "Cestovní tipy a exkluzivní nabídky.",
    "news.placeholder": "Váš e-mail", "news.cta": "Přihlásit K Odběru",
    "footer.tagline": "Nezapomenutelná safari dobrodružství v Tanzanii od roku 2010.",
    "footer.quickLinks": "Rychlé Odkazy", "footer.adventures": "Dobrodružství",
    "footer.contact": "Kontakt", "footer.rights": "Všechna práva vyhrazena.",
    "packages.title": "Turistické Balíčky", "packages.subtitle": "Vyberte nebo sestavte vlastní cestu.",
    "packages.label": "Dobrodružství", "packages.all": "Vše", "packages.easy": "Snadný",
    "packages.moderate": "Střední", "packages.challenging": "Náročný",
    "packages.included": "Zahrnuto:", "packages.bookNow": "Rezervovat",
    "packages.customCta": "Nenašli jste dokonalý výlet?", "packages.buildCustom": "Vlastní Balíček",
    "perPerson": "/osoba", "whatsapp.tooltip": "Chatujte s námi na WhatsApp",
  },
  hu: {
    "nav.home": "Főoldal", "nav.destinations": "Úticélok", "nav.packages": "Csomagok",
    "nav.map": "Térkép", "nav.custom": "Egyedi Utazás", "nav.about": "Rólunk",
    "nav.blog": "Blog", "nav.gallery": "Galéria", "nav.contact": "Kapcsolat",
    "nav.signIn": "Bejelentkezés", "nav.signOut": "Kijelentkezés", "nav.admin": "Admin",
    "nav.myBookings": "Foglalásaim",
    "hero.subtitle": "Fedezze fel a vad szépséget",
    "hero.title1": "Fedezze fel", "hero.title2": "Tanzánia szívét",
    "hero.desc": "A Szerenga síkságaitól Zanzibár strandjaig — felejthetetlen szafarikalandok.",
    "hero.cta1": "Csomagok Megtekintése", "hero.cta2": "Egyedi Utazás",
    "hero.stat.travelers": "Elégedett Utas", "hero.stat.years": "Év Tapasztalat",
    "hero.stat.countries": "Kiszolgált Ország", "hero.stat.rating": "Átlagos Értékelés",
    "dest.label": "Tanzánia Felfedezése", "dest.title": "Top Úticélok", "dest.viewAll": "Összes",
    "pkg.label": "Kalandjaink", "pkg.title": "Népszerű Csomagok", "pkg.viewAll": "Összes",
    "pkg.viewDetails": "Részletek", "pkg.days": "nap", "pkg.max": "Max",
    "test.label": "Utazók Történetei", "test.title": "Mit Mondanak Vendégeink",
    "news.title": "Maradjon Naprakész", "news.desc": "Utazási tippek és exkluzív ajánlatok.",
    "news.placeholder": "E-mail címe", "news.cta": "Feliratkozás",
    "footer.tagline": "Felejthetetlen szafarikalandok Tanzániában 2010 óta.",
    "footer.quickLinks": "Gyors Linkek", "footer.adventures": "Kalandok",
    "footer.contact": "Kapcsolat", "footer.rights": "Minden jog fenntartva.",
    "packages.title": "Túracsomagok", "packages.subtitle": "Válasszon vagy tervezze meg egyedi útját.",
    "packages.label": "Kalandok", "packages.all": "Összes", "packages.easy": "Könnyű",
    "packages.moderate": "Közepes", "packages.challenging": "Kihívást Jelentő",
    "packages.included": "Tartalmazza:", "packages.bookNow": "Foglaljon Most",
    "packages.customCta": "Nem találta a tökéletest?", "packages.buildCustom": "Egyedi Csomag",
    "perPerson": "/fő", "whatsapp.tooltip": "Csevegjen velünk WhatsApp-on",
  },
};

// ─── PROVIDER ───────────────────────────────────────────────────────────────

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    if (detected) return;
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      const browserLang = navigator.language?.substring(0, 2) || "en";
      let cc = "US";

      const tzMap: Array<[string, string]> = [
        ["Europe/Berlin", "DE"], ["Europe/Vienna", "DE"], ["Europe/Zurich", "CH"],
        ["Europe/Paris", "FR"], ["Europe/London", "GB"], ["Africa/Dar_es_Salaam", "TZ"],
        ["Africa/Nairobi", "KE"], ["Europe/Rome", "IT"], ["Europe/Madrid", "ES"],
        ["Europe/Amsterdam", "NL"], ["Europe/Warsaw", "PL"], ["Europe/Prague", "CZ"],
        ["Europe/Budapest", "HU"], ["Europe/Stockholm", "SE"], ["Europe/Oslo", "NO"],
        ["Europe/Copenhagen", "DK"], ["Europe/Helsinki", "FI"], ["Europe/Lisbon", "PT"],
        ["Europe/Moscow", "RU"], ["Asia/Tokyo", "JP"], ["Asia/Shanghai", "CN"],
        ["Asia/Hong_Kong", "HK"], ["Asia/Seoul", "KR"], ["Asia/Dubai", "AE"],
        ["Asia/Riyadh", "SA"], ["Australia/", "AU"], ["America/Sao_Paulo", "BR"],
        ["America/Toronto", "CA"], ["America/Vancouver", "CA"],
      ];
      for (const [prefix, code] of tzMap) {
        if (tz.startsWith(prefix)) { cc = code; break; }
      }
      if (cc === "US") {
        const lmap: Record<string, string> = {
          de: "DE", fr: "FR", sw: "TZ", es: "ES", it: "IT", nl: "NL",
          pt: "PT", pl: "PL", zh: "CN", ja: "JP", ko: "KR", ar: "AE",
          ru: "RU", sv: "SE", da: "DK", no: "NO", fi: "FI", cs: "CZ", hu: "HU",
        };
        if (lmap[browserLang]) cc = lmap[browserLang];
      }
      setCurrency(geoToCurrency[cc] || "USD");
      setLanguage(geoToLanguage[cc] || "en");
    } catch { /* fallback */ }
    setDetected(true);
  }, [detected]);

  const t = (key: string): string =>
    translations[language]?.[key] ?? translations.en[key] ?? key;

  const formatPrice = (usd: number): string => {
    const converted = Math.round(usd * exchangeRates[currency]);
    const sym = currencySymbols[currency];
    return currency === "TZS"
      ? `${sym} ${converted.toLocaleString()}`
      : `${sym}${converted.toLocaleString()}`;
  };

  return (
    <LocaleContext.Provider value={{ language, currency, setLanguage, setCurrency, t, formatPrice }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => useContext(LocaleContext);

export const languageNames: Record<Language, string> = {
  en: "English", de: "Deutsch", fr: "Français", sw: "Kiswahili", es: "Español",
  it: "Italiano", nl: "Nederlands", pt: "Português", pl: "Polski", zh: "中文",
  ja: "日本語", ko: "한국어", ar: "العربية", ru: "Русский", sv: "Svenska",
  da: "Dansk", no: "Norsk", fi: "Suomi", cs: "Čeština", hu: "Magyar",
};

export const currencyNames: Record<Currency, string> = {
  USD: "USD ($)", EUR: "EUR (€)", GBP: "GBP (£)", TZS: "TZS (TSh)", CHF: "CHF",
  SEK: "SEK (kr)", NOK: "NOK (kr)", DKK: "DKK (kr)", PLN: "PLN (zł)",
  CZK: "CZK (Kč)", JPY: "JPY (¥)", CNY: "CNY (¥)", KRW: "KRW (₩)", AED: "AED",
  AUD: "AUD (A$)", CAD: "CAD (C$)", BRL: "BRL (R$)", RUB: "RUB (₽)",
  HUF: "HUF (Ft)", HKD: "HKD (HK$)",
};


