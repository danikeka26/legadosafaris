```import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

const heroVideo = "https://cdn.pixabay.com/video/2020/05/25/39831-424930953_large.mp4";
const heroPoster = "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600&h=900&fit=crop";

const HeroSection = () => {
  const { t } = useLocale();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" role="banner" aria-label={t("hero.subtitle")}>
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={heroPoster}
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <source src={heroVideo} type="video/mp4" />
        <img src={heroPoster} alt="Serengeti landscape at golden hour with wildlife" className="absolute inset-0 w-full h-full object-cover" />
      </video>
      <div className="absolute inset-0 bg-hero-overlay" aria-hidden="true" />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-safari-gold text-lg font-medium tracking-wide uppercase mb-4"
        >
          {t("hero.subtitle")}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6 font-[var(--font-display)]"
        >
          {t("hero.title1")}{" "}
          <span className="text-gradient-safari">{t("hero.title2")}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-8"
        >
          {t("hero.desc")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg" className="bg-safari-gradient text-primary-foreground text-lg px-8">
            <Link to="/packages">{t("hero.cta1")}</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8">
            <Link to="/custom-package">{t("hero.cta2")}</Link>
          </Button>
        </motion.div>
      </div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <ChevronDown className="h-8 w-8 text-primary-foreground/60" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
```




import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ChevronDown, VolumeX, Volume2 } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

// Safari wildlife video — pixabay free license
const heroVideo = "https://cdn.pixabay.com/video/2020/05/25/39831-424930953_large.mp4";
// Fast-loading poster — shown immediately, fades out as video loads
const heroPoster = "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=1080&fit=crop&q=80";

const HeroSection = () => {
  const { t } = useLocale();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      // Browser blocked autoplay — poster remains visible
    });
  }, [videoReady]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
  };

  const stats = [
    { value: "500+", label: t("hero.stat.travelers") },
    { value: "15+",  label: t("hero.stat.years") },
    { value: "60+",  label: t("hero.stat.countries") },
    { value: "4.9★", label: t("hero.stat.rating") },
  ];

  return (
    <section
      className="relative h-[100svh] min-h-[560px] flex items-center justify-center overflow-hidden"
      role="banner"
      aria-label={`${t("hero.title1")} ${t("hero.title2")} — ${t("hero.subtitle")}`}
    >
      {/* Video Background — preload=metadata so poster shows instantly */}
      {!videoFailed && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={heroPoster}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          aria-hidden="true"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      )}

      {/* Poster / fallback — always rendered, fades behind video */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
          videoReady && !videoFailed ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundImage: `url(${heroPoster})` }}
        role="img"
        aria-label="Serengeti savanna at golden hour — wide open plains with golden light"
      />

      {/* High-contrast gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0.18) 38%, rgba(0,0,0,0.65) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Hero content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto w-full">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-amber-400 text-sm sm:text-base md:text-lg font-semibold tracking-widest uppercase mb-3 drop-shadow-md"
        >
          {t("hero.subtitle")}
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 md:mb-6"
          style={{ textShadow: "0 2px 24px rgba(0,0,0,0.55)" }}
        >
          {t("hero.title1")}{" "}
          <span className="text-amber-400">{t("hero.title2")}</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/90 text-sm sm:text-base md:text-xl max-w-2xl mx-auto mb-6 md:mb-8 leading-relaxed"
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.65)" }}
        >
          {t("hero.desc")}
        </motion.p>

        {/* CTAs — min-h-[48px] for touch targets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-amber-500 hover:bg-amber-600 text-white text-sm md:text-lg px-6 md:px-8 min-h-[48px] shadow-xl transition-all font-semibold"
          >
            <Link to="/packages">{t("hero.cta1")}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-2 border-white/70 text-white text-sm md:text-lg px-6 md:px-8 min-h-[48px] font-semibold backdrop-blur-sm hover:border-white hover:bg-white/10"
            style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
          >
            <Link to="/custom-package">{t("hero.cta2")}</Link>
          </Button>
        </motion.div>

        {/* Trust stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-10 md:mt-14 flex flex-wrap justify-center gap-5 md:gap-10"
          aria-label="Key statistics"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center"
              role="group"
              aria-label={`${stat.value} ${stat.label}`}
            >
              <div
                className="text-white font-extrabold text-xl md:text-2xl leading-tight"
                style={{ textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}
              >
                {stat.value}
              </div>
              <div className="text-white/70 text-xs md:text-sm mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Mute/unmute toggle (shown only when video is playing) */}
      {videoReady && !videoFailed && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={toggleMute}
          className="absolute bottom-16 right-4 md:right-8 z-20 bg-black/40 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-black/60 transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          aria-label={muted ? "Unmute background video" : "Mute background video"}
          title={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? (
            <VolumeX className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
          )}
        </motion.button>
      )}

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20"
        aria-hidden="true"
      >
        <ChevronDown className="h-7 w-7 md:h-8 md:w-8 text-white/60" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
