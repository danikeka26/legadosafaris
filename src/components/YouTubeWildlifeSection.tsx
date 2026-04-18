import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";
import RevealOnScroll from "@/components/cinema/RevealOnScroll";

const YOUTUBE_VIDEO_ID = "GfO-3Oir-qM";
const THUMBNAIL = `https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/maxresdefault.jpg`;

const YouTubeWildlifeSection = () => {
  const { t } = useLocale();
  const [playing, setPlaying] = useState(false);

  return (
    <section
      className="relative cinema-section py-28 md:py-36 overflow-hidden"
      aria-labelledby="wildlife-video-heading"
    >
      <div className="absolute inset-0 bg-cinema-night" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center mb-14">
          <p className="text-cinema-gold font-semibold text-xs sm:text-sm uppercase tracking-[0.4em] mb-4">
            {t("video.label") !== "video.label" ? t("video.label") : "Experience Tanzania"}
          </p>
          <h2
            id="wildlife-video-heading"
            className="text-editorial text-4xl sm:text-5xl md:text-6xl font-bold text-white italic mb-5"
          >
            {t("video.title") !== "video.title" ? t("video.title") : "Wildlife in Motion"}
          </h2>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">
            {t("video.desc") !== "video.desc"
              ? t("video.desc")
              : "Watch the breathtaking wildlife of Tanzania — lions, elephants, and the Great Migration in all their glory."}
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={150}>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-cinema border border-white/10 group">
            {/* Cinematic glow behind frame */}
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-cinema-gold/20 via-transparent to-cinema-gold/20 pointer-events-none" aria-hidden="true" />

            {playing ? (
              <iframe
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                title="Tanzania Wildlife Video"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                onClick={() => setPlaying(true)}
                className="absolute inset-0 w-full h-full cursor-pointer focus-ring-cinema"
                aria-label="Play Tanzania wildlife video"
              >
                <img
                  src={THUMBNAIL}
                  alt="Tanzania wildlife video thumbnail — lions on the Serengeti"
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40 group-hover:from-black/60 group-hover:to-black/30 transition-colors duration-500" />

                {/* Animated play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Outer pulse ring */}
                  <motion.div
                    animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                    className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full"
                    style={{ background: "var(--cinema-glow)" }}
                  />
                  {/* Inner pulse ring */}
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0.2, 0.8] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut", delay: 0.4 }}
                    className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full"
                    style={{ background: "var(--cinema-glow)" }}
                  />
                  {/* Button */}
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center shadow-glow-gold bg-safari-gradient"
                  >
                    <Play className="h-8 w-8 sm:h-10 sm:w-10 text-white ml-1" fill="white" />
                  </motion.div>
                </div>

                {/* Bottom caption */}
                <div className="absolute bottom-6 left-6 right-6 text-left">
                  <p className="text-cinema-gold uppercase tracking-[0.3em] text-[10px] font-semibold mb-1.5">
                    Documentary
                  </p>
                  <p className="text-white font-bold text-lg sm:text-2xl text-editorial italic">
                    Tanzania — The Great Migration
                  </p>
                </div>
              </button>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default YouTubeWildlifeSection;
