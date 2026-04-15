import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

// 🔧 UPDATE: Replace with your actual WhatsApp business number (no +, no spaces)
const WHATSAPP_NUMBER = "255613127329";

const WhatsAppSVG = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// Pre-filled greeting messages in each supported language
const greetingMessages: Record<string, string> = {
  en: "Hello! I'm interested in booking a Tanzania safari. Can you help me?",
  de: "Hallo! Ich möchte eine Tansania-Safari buchen. Können Sie mir helfen?",
  fr: "Bonjour! Je souhaite réserver un safari en Tanzanie. Pouvez-vous m'aider?",
  sw: "Habari! Nataka kuhifadhi safari Tanzania. Mnaweza kunisaidia?",
  es: "¡Hola! Me interesa reservar un safari en Tanzania. ¿Pueden ayudarme?",
  it: "Ciao! Sono interessato/a a prenotare un safari in Tanzania. Potete aiutarmi?",
  nl: "Hallo! Ik wil graag een Tanzania safari boeken. Kunnen jullie me helpen?",
  pt: "Olá! Estou interessado/a em reservar um safari na Tanzânia. Podem ajudar-me?",
  pl: "Dzień dobry! Jestem zainteresowany/a rezerwacją safari w Tanzanii. Czy możecie mi pomóc?",
  zh: "你好！我有兴趣预订坦桑尼亚的野生动物园。请问能帮助我吗？",
  ja: "こんにちは！タンザニアのサファリを予約したいです。お手伝いいただけますか？",
  ko: "안녕하세요! 탄자니아 사파리 예약에 관심이 있습니다. 도와주실 수 있나요?",
  ar: "مرحباً! أنا مهتم بحجز سفاري في تنزانيا. هل يمكنكم مساعدتي؟",
  ru: "Здравствуйте! Я хочу забронировать сафари в Танзании. Вы можете помочь?",
  sv: "Hej! Jag är intresserad av att boka en Tanzania safari. Kan ni hjälpa mig?",
  da: "Hej! Jeg er interesseret i at booke en Tanzania safari. Kan I hjælpe mig?",
  no: "Hei! Jeg er interessert i å bestille en Tanzania safari. Kan dere hjelpe meg?",
  fi: "Hei! Olen kiinnostunut varaamaan Tansanian safarin. Voitteko auttaa minua?",
  cs: "Dobrý den! Mám zájem o rezervaci safari v Tanzanii. Můžete mi pomoci?",
  hu: "Jó napot! Tanzániai szafari foglalás iránt érdeklődöm. Tudnának segíteni?",
};

const WhatsAppButton = () => {
  const { t, language } = useLocale();
  const [hovered, setHovered] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const message = greetingMessages[language] || greetingMessages.en;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const tooltipText = t("whatsapp.tooltip") || "Chat with us on WhatsApp";

  return (
    <div className="fixed bottom-6 left-4 md:left-6 z-50 flex flex-col items-start gap-2">
      {/* Tooltip bubble */}
      <AnimatePresence>
        {hovered && !dismissed && (
          <motion.div
            initial={{ opacity: 0, x: -8, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -8, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            className="relative bg-white rounded-2xl rounded-bl-sm shadow-2xl border border-gray-100 p-3 max-w-[200px]"
            role="tooltip"
            id="whatsapp-tooltip"
          >
            {/* Dismiss */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setDismissed(true);
                setHovered(false);
              }}
              className="absolute -top-2 -right-2 bg-gray-400 hover:bg-gray-600 text-white rounded-full w-5 h-5 flex items-center justify-center transition-colors"
              aria-label="Dismiss WhatsApp prompt"
            >
              <X className="h-2.5 w-2.5" aria-hidden="true" />
            </button>
            <p className="font-bold text-green-700 text-sm mb-0.5">Instant support 🌍</p>
            <p className="text-xs text-gray-500 leading-snug">We reply within minutes on WhatsApp!</p>
            {/* Tail */}
            <div
              className="absolute -bottom-1.5 left-4 w-3 h-3 bg-white border-l border-b border-gray-100 rotate-[-45deg]"
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tooltipText}
        aria-describedby={hovered && !dismissed ? "whatsapp-tooltip" : undefined}
        title={tooltipText}
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-400 focus-visible:ring-offset-2"
        style={{ backgroundColor: "#25D366" }}
        onMouseEnter={() => !dismissed && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => !dismissed && setHovered(true)}
        onBlur={() => setHovered(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.94 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", delay: 2.0, stiffness: 220, damping: 15 }}
      >
        <WhatsAppSVG className="w-8 h-8 text-white relative z-10" />

        {/* Pulse ring */}
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: "#25D366", zIndex: 0 }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.55, 0, 0.55] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 2.6 }}
          aria-hidden="true"
        />
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
