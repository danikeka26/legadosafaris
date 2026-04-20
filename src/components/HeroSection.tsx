import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ChevronDown, VolumeX, Volume2 } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import AmbientParticles from "@/components/cinema/AmbientParticles";
import AmbientSoundscape from "@/components/cinema/AmbientSoundscape";
import heroSavanna from "@/assets/hero-savanna.jpg";

const heroVideo = "https://cdn.pixabay.com/video/2026/03/05/338442_medium.mp4";
const heroPoster = heroSavanna;

const HeroSection = () => {
  const { t } = useLocale();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [muted, setMuted] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, [videoReady]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
  };

  const stats = [
    { value: "500+", label: t("hero.stat.travelers") },
    { value: "15+", label: t("hero.stat.years") },
    { value: "60+", label: t("hero.stat.countries") },
    { value: "4.9★", label: t("hero.stat.rating") },
  ];

  // Parallax: content moves slower, media moves faster (depth)
  const contentTranslate = scrollY * 0.25;
  const mediaTranslate = scrollY * 0.45;
  const contentOpacity = Math.max(0, 1 - scrollY / 600);

  return (
    <section
      className="relative h-[100svh] min-h-[640px] flex items-center justify-center overflow-hidden cinema-section"
      role="banner"
      aria-label={`${t("hero.title1")} ${t("hero.title2")} — ${t("hero.subtitle")}`}
    >
      {/* Media layer (background) — parallax + slow zoom */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${mediaTranslate}px, 0)` }}
        aria-hidden="true"
      >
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
            } animate-slow-zoom`}
            onCanPlay={() => setVideoReady(true)}
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        )}
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 animate-slow-zoom ${
            videoReady && !videoFailed ? "opacity-0" : "opacity-100"
          }`}
          style={{ backgroundImage: `url(${heroPoster})` }}
        />
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-cinema-overlay" />
        {/* Ember glow at bottom */}
        <div className="absolute inset-0 bg-cinema-ember opacity-70" />
      </div>

      {/* Ambient drifting particles */}
      <AmbientParticles count={22} />

      {/* Content layer (parallax + fade on scroll) */}
      <div
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto w-full will-change-transform"
        style={{
          transform: `translate3d(0, ${contentTranslate}px, 0)`,
          opacity: contentOpacity,
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm sm:text-base font-semibold tracking-[0.3em] uppercase mb-5 text-cinema-gold drop-shadow-md"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-editorial text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6"
          style={{ textShadow: "0 4px 32px rgba(0,0,0,0.6)" }}
        >
          {t("hero.title1")}{" "}
          <span className="block sm:inline text-cinema-gold italic">{t("hero.title2")}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-white/85 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}
        >
          {t("hero.desc")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-safari-gradient text-white text-sm md:text-base px-8 md:px-10 min-h-[52px] shadow-glow-gold transition-all font-semibold tracking-wide rounded-full glow-hover"
          >
            <Link to="/packages">{t("hero.cta1")}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="glass-panel-strong text-white text-sm md:text-base px-8 md:px-10 min-h-[52px] font-semibold tracking-wide rounded-full border-white/30 hover:border-white hover:bg-white/15"
          >
            <Link to="/custom-package">{t("hero.cta2")}</Link>
          </Button>
        </motion.div>

        {/* Trust stats — glass pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-14 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-5 md:gap-x-12 glass-panel rounded-full px-6 md:px-10 py-4 md:py-5 max-w-3xl mx-auto"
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
                className="text-cinema-gold font-bold text-lg md:text-2xl leading-tight"
                style={{ textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}
              >
                {stat.value}
              </div>
              <div className="text-white/70 text-[10px] md:text-xs mt-0.5 uppercase tracking-wider font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Audio controls — video mute + ambient soundscape */}
      <div className="absolute bottom-20 right-4 md:right-8 z-20 flex flex-col gap-2">
        {videoReady && !videoFailed && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            onClick={toggleMute}
            className="glass-panel-strong text-white p-3 rounded-full hover:scale-110 transition-transform focus-ring-cinema"
            aria-label={muted ? "Unmute background video" : "Mute background video"}
            aria-pressed={!muted}
            title={muted ? "Unmute video" : "Mute video"}
          >
            {muted ? (
              <VolumeX className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
            )}
          </motion.button>
        )}
        <AmbientSoundscape />
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        aria-hidden="true"
        style={{ opacity: contentOpacity }}
      >
        <span className="text-white/50 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="h-5 w-5 text-white/60" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
