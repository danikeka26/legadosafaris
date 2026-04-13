import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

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
