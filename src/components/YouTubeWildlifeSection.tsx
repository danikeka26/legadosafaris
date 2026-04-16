import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useLocale } from "@/hooks/useLocale";

// Free wildlife documentary — BBC Earth on YouTube
const YOUTUBE_VIDEO_ID = "GfO-3Oir-qM";
const THUMBNAIL = `https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/maxresdefault.jpg`;

const YouTubeWildlifeSection = () => {
  const { t } = useLocale();
  const [playing, setPlaying] = useState(false);

  return (
    <section className="py-20 bg-stone-900" aria-labelledby="wildlife-video-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-400 font-semibold text-sm uppercase tracking-widest mb-2"
          >
            {t("video.label") !== "video.label" ? t("video.label") : "Experience Tanzania"}
          </motion.p>
          <motion.h2
            id="wildlife-video-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-white"
          >
            {t("video.title") !== "video.title" ? t("video.title") : "Wildlife in Motion"}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-400 mt-3 max-w-xl mx-auto text-sm sm:text-base"
          >
            {t("video.desc") !== "video.desc"
              ? t("video.desc")
              : "Watch the breathtaking wildlife of Tanzania — lions, elephants, and the Great Migration in all their glory."}
          </motion.p>
        </div>

        {/* Video container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-stone-700/50"
        >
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
              className="absolute inset-0 w-full h-full group cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900"
              aria-label="Play Tanzania wildlife video"
            >
              {/* Thumbnail */}
              <img
                src={THUMBNAIL}
                alt="Tanzania wildlife video thumbnail — lions on the Serengeti"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />

              {/* Animated Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Pulsing ring */}
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-amber-500/30"
                />
                {/* Button circle */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-500 flex items-center justify-center shadow-xl group-hover:bg-amber-400 transition-colors"
                >
                  <Play className="h-7 w-7 sm:h-9 sm:w-9 text-white ml-1" fill="white" />
                </motion.div>
              </div>

              {/* Bottom text */}
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <p className="text-white font-semibold text-sm sm:text-base drop-shadow-lg">
                  🎬 Tanzania Safari — The Great Migration
                </p>
                <p className="text-white/70 text-xs sm:text-sm drop-shadow">
                  Click to play
                </p>
              </div>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default YouTubeWildlifeSection;
