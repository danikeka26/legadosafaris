import { useEffect, useRef, useState } from "react";

/**
 * Cinematic 3-scene scroll narrative.
 * Uses sticky positioning so the hero text holds while you scroll through scenes.
 * Each scene fades/scales based on scroll progress within the section.
 */
const scenes = [
  {
    eyebrow: "Chapter I",
    title: "Not just a trip.",
    sub: "A passage through landscapes that have shaped imagination for centuries.",
    bg: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&q=80",
  },
  {
    eyebrow: "Chapter II",
    title: "A story you'll tell forever.",
    sub: "From the silence before sunrise to the thunder of a thousand wildebeest — moments that mark you.",
    bg: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80",
  },
  {
    eyebrow: "Chapter III",
    title: "Luxury. Adventure. Authenticity.",
    sub: "Three pillars. One unforgettable Tanzania.",
    bg: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=1920&q=80",
  },
];

const ScrollNarrative = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof window === "undefined") return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / total));
      setProgress(p);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Each scene takes 1/3 of progress
  const sceneCount = scenes.length;
  const activeIndex = Math.min(sceneCount - 1, Math.floor(progress * sceneCount));

  return (
    <section
      ref={sectionRef}
      className="relative cinema-section"
      style={{ height: `${sceneCount * 100}vh` }}
      aria-label="Our story"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background layers — crossfade between scenes */}
        {scenes.map((scene, i) => {
          const sceneStart = i / sceneCount;
          const sceneEnd = (i + 1) / sceneCount;
          // Local progress within this scene (0 → 1)
          const local = Math.max(0, Math.min(1, (progress - sceneStart) / (sceneEnd - sceneStart)));
          // Opacity: fade in over first 25%, hold, fade out over last 25%
          const opacity = i === activeIndex
            ? 1
            : i === activeIndex - 1
              ? Math.max(0, 1 - local * 4)
              : 0;
          // Subtle Ken Burns
          const scale = 1.05 + local * 0.08;

          return (
            <div
              key={i}
              className="absolute inset-0 transition-opacity duration-700 ease-out"
              style={{ opacity }}
              aria-hidden="true"
            >
              <div
                className="absolute inset-0 bg-cover bg-center will-change-transform"
                style={{
                  backgroundImage: `url(${scene.bg})`,
                  transform: `scale(${scale})`,
                  transition: "transform 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
              <div className="absolute inset-0 bg-cinema-overlay" />
            </div>
          );
        })}

        {/* Foreground content — current scene's text */}
        <div className="relative z-10 h-full flex items-center justify-center px-6">
          <div className="max-w-4xl text-center">
            {scenes.map((scene, i) => {
              const isActive = i === activeIndex;
              return (
                <div
                  key={i}
                  className="absolute inset-0 flex items-center justify-center px-6 transition-all duration-700 ease-out"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "translateY(0) scale(1)" : "translateY(20px) scale(0.98)",
                    filter: isActive ? "blur(0)" : "blur(8px)",
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  aria-hidden={!isActive}
                >
                  <div className="max-w-4xl">
                    <p className="text-cinema-gold uppercase tracking-[0.4em] text-xs sm:text-sm mb-6 font-semibold">
                      {scene.eyebrow}
                    </p>
                    <h2 className="text-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 italic">
                      {scene.title}
                    </h2>
                    <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
                      {scene.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scene indicator (chapter dots) */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3" aria-hidden="true">
          {scenes.map((_, i) => (
            <div
              key={i}
              className="h-1 rounded-full transition-all duration-500"
              style={{
                width: i === activeIndex ? "32px" : "12px",
                background: i === activeIndex ? "var(--color-safari-gold)" : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollNarrative;
